// 031 Masse et centrage : questions, exercices et leçons.
ATPL.subject('031','Masse et centrage','Mass and balance',75,25,{
'01':'Rôle et limites','02':'Définitions des masses','04':'Pesée et documents','05':'Calcul du centre de gravité','06':'Chargement et arrimage'});
{
const{ri,pick,n,fr}=ATPL.h,{T:t0,L:l0,badge}=ATPL.fig,I='#1d1a16',G=(...a)=>ATPL.gen('031',...a);
const T=(x,y,s,o={})=>t0(x,y,s,{f:I,s:12,...o}),L=(a,b,c=I,w=2)=>l0(a,b,c,w);
const S=(w,h,b,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="max-width:520px"><rect width="${w}" height="${h}" rx="12" fill="#f6f1e4"/>${b}</svg>`;
// Enveloppe de centrage : abscisse 10 à 40 % MAC, ordonnée 40 à 70 t.
const X=c=>50+(c-10)*10,Y=m=>250-(m-40)*7;
const env=pts=>S(380,300,`${[10,15,20,25,30,35,40].map(c=>L([X(c),40],[X(c),250],'#cfc6b0',1)+T(X(c),268,c)).join('')}${[40,45,50,55,60,65,70].map(m=>L([50,Y(m)],[350,Y(m)],'#cfc6b0',1)+T(42,Y(m)+4,m,{a:'end'})).join('')}<path d="M${X(16)} ${Y(40)}L${X(14)} ${Y(55)}L${X(20)} ${Y(66)}H${X(33)}L${X(35)} ${Y(55)}L${X(33)} ${Y(40)}Z" fill="#2a7a3b22" stroke="#2a7a3b" stroke-width="3"/>${T(200,290,'CG, % MAC')}${T(50,28,'Mass, tonnes',{a:'start'})}${pts}`,'Centre of gravity envelope');
G('gmb1','05','img','Point dans l\'enveloppe',()=>{const inn=pick([[24,60],[28,50],[18,57],[31,62]]),out=[[12,45],[37,60],[16,64],[27,69]];const l=ATPL.h.shuf([inn,...out.sort(()=>Math.random()-.5).slice(0,3)]),N='ABCD';
 return{fig:env(l.map((p,i)=>badge(N[i],X(p[0]),Y(p[1]))).join('')),q:'Which loading condition is within the approved envelope?',letters:[...N],ok:N[l.indexOf(inn)],ex:`Le seul point à l'intérieur du contour est ${N[l.indexOf(inn)]} : ${inn[1]} t et ${inn[0]} % MAC. Les autres dépassent une limite de masse ou de centrage.`}});
G('gmb2','05','img','Limite dépassée',()=>{const k=pick([['forward CG limit',[12,50],'à gauche du contour : centrage trop avant'],['aft CG limit',[38,52],'à droite du contour : centrage trop arrière'],['maximum structural mass',[26,69],'au-dessus du contour : masse trop forte']]);
 return{fig:env(badge('A',X(k[1][0]),Y(k[1][1]))),q:'Which limit does point A exceed?',o:[k[0],...['forward CG limit','aft CG limit','maximum structural mass','minimum operating mass'].filter(x=>x!==k[0])],ex:`Le point est ${k[2]}. Lis d'abord l'axe horizontal (centrage), puis l'axe vertical (masse).`}});
G('gmb3','05','calc','CG à partir de trois masses',()=>{const a=[ri(600,900,50),ri(150,300,10),ri(60,120,10)],d=[2.2,2.9,3.6],M=a[0]+a[1]+a[2],m=a.reduce((s,x,i)=>s+x*d[i],0),x=i=>40+d[i]*80;
 return{fig:S(380,170,`${L([40,110],[360,110],I,5)}${L([40,40],[40,130],'#8a5526',2)}${T(44,34,'Datum',{a:'start'})}${a.map((k,i)=>`<rect x="${x(i)-18}" y="78" width="36" height="30" fill="${['#1c5fc4','#2a7a3b','#c0251b'][i]}"/>`+T(x(i),66,k+' kg',{b:1})+T(x(i),134,d[i]+' m')).join('')}`,'Masses on a beam'),q:'Calculate the distance from the datum to the CG.',num:m/M,tol:.02,unit:'m',
 ex:`Moments : ${a.map((k,i)=>`${k} × ${fr(d[i])} = ${n(k*d[i])}`).join(', ')} kg·m.\nMoment total : ${n(m)} kg·m.\nMasse totale : ${n(M)} kg.\nCG = [[${n(m)}|${n(M)}]] = ${fr(m/M,2)} m.`}});
G('gmb4','05','calc','CG en pourcentage de MAC',()=>{const le=ri(14,18),c=pick([4,4.5,5]),p=ri(15,32),x=le+c*p/100;return{q:`LEMAC is ${le} m aft of the datum and the MAC is ${c} m. The CG is ${x.toFixed(2)} m aft of the datum. Express the CG in % MAC.`,num:(+x.toFixed(2)-le)/c*100,tol:.6,unit:'%',ex:`Distance entre LEMAC et le CG : ${fr(x,2)} − ${le} = ${fr(x-le,2)} m.\nRapport à la corde : [[${fr(x-le,2)}|${fr(c)}]] = ${fr((x-le)/c,3)}.\nEn pourcentage : ${fr((x-le)/c*100,0)} % MAC.`}});
G('gmb5','05','calc','Déplacer une charge',()=>{const M=ri(40,60,2)*1000,m=ri(300,900,100),d=ri(8,16),v=m*d/M;return{q:`The aircraft mass is ${n(M)} kg. A load of ${m} kg is moved ${d} m aft. How far does the CG move aft?`,num:v,tol:.01,unit:'m',ex:`La masse totale ne change pas, seul le moment change.\nVariation de moment : ${m} × ${d} = ${n(m*d)} kg·m.\nDéplacement du CG = [[${n(m*d)}|${n(M)}]] = ${fr(v,3)} m vers l'arrière.`}});
G('gmb6','05','calc','Ajouter une charge en soute',()=>{const M=ri(40,60,2)*1000,m=ri(500,2000,250),cg=ri(16,19),h=cg+ri(5,9),v=m*(h-cg)/(M+m);return{q:`Mass ${n(M)} kg, CG ${cg} m aft of the datum. ${n(m)} kg is added in a hold ${h} m aft of the datum. How far does the CG move aft?`,num:v,tol:.01,unit:'m',ex:`Bras par rapport à l'ancien CG : ${h} − ${cg} = ${h-cg} m.\nNouvelle masse : ${n(M)} + ${n(m)} = ${n(M+m)} kg.\nDéplacement = [[${n(m)} × ${h-cg}|${n(M+m)}]] = ${fr(v,3)} m vers l'arrière.`}});
G('gmb7','02','calc','Charge marchande maximale',()=>{const D=ri(34000,36000,500),Z=ri(51000,53000,500),TO=ri(62000,66000,500),LM=ri(54000,56000,500),F=ri(9000,15000,500),tr=F-ri(3000,4000,500),c=[['MZFM',Z],['MTOM',TO-F],['MLM',LM+tr-F]],b=c.reduce((x,y)=>y[1]<x[1]?y:x);
 return{q:`DOM ${n(D)} kg, MZFM ${n(Z)} kg, MTOM ${n(TO)} kg, MLM ${n(LM)} kg. Take-off fuel ${n(F)} kg, trip fuel ${n(tr)} kg. Calculate the maximum traffic load.`,num:b[1]-D,tol:50,unit:'kg',ex:`Ramène chaque limite à une masse sans carburant.\nMZFM : ${n(Z)} kg.\nMTOM : ${n(TO)} − ${n(F)} = ${n(TO-F)} kg.\nMLM : ${n(LM)} − carburant à l'atterrissage (${n(F)} − ${n(tr)} = ${n(F-tr)}) = ${n(LM-F+tr)} kg.\nLa plus faible est donnée par la ${b[0]}.\nCharge marchande = ${n(b[1])} − ${n(D)} = ${n(b[1]-D)} kg.`}});
G('gmb8','06','calc','Charge au plancher',()=>{const a=pick([.5,.6,.8,1]),b=pick([.5,.8,1.2]),m=ri(200,500,50),v=m/(a*b);return{q:`A box of ${m} kg has a base of ${a} m × ${b} m. Calculate the load on the floor.`,num:v,tol:v*.01,unit:'kg/m²',ex:`Surface de contact : ${fr(a)} × ${fr(b)} = ${fr(a*b,2)} m².\nCharge répartie = [[${m}|${fr(a*b,2)}]] = ${n(v)} kg/m².\nSi c'est au-dessus de la limite du plancher, on élargit l'appui avec une palette.`}});
}
ATPL.bloc('031',String.raw`
# mb01 | 01 | Compared with a mid CG, a CG at the forward limit gives:
+ a higher stall speed and higher fuel consumption
~ a lower stall speed and higher fuel consumption | La déportance de l'empennage s'ajoute au poids. L'aile doit porter plus, donc la vitesse de décrochage augmente.
~ a higher stall speed and lower fuel consumption | Plus de portance à l'aile et plus de déportance derrière, cela veut dire plus de traînée induite, donc plus de carburant.
~ lower stick forces in the flare | Le bras entre le CG et la gouverne est plus long et la stabilité plus forte : il faut au contraire tirer davantage.
e CG avant : l'empennage doit pousser plus fort vers le bas, ce qui revient à alourdir l'avion.
? Sur un avion classique, le CG est devant le centre de poussée. La portance crée un moment à piquer, que l'empennage équilibre par une force vers le bas. Plus le CG avance, plus ce moment est grand, donc plus la déportance l'est aussi.
= Équilibre vertical : portance de l'aile = poids + déportance. La vitesse de décrochage suit √portance, et la traînée induite suit le carré de la portance.
! CG avant : stable, lourd au manche, gourmand, décroche plus tôt. La limite avant vient surtout de l'autorité de la profondeur à la rotation et à l'arrondi.
# mb02 | 01 | The aft CG limit is mainly set by:
+ the minimum acceptable longitudinal static stability
~ the maximum load on the nose wheel | C'est l'inverse : un CG arrière décharge la roulette de nez. C'est même un problème de direction au sol.
~ the elevator authority for the landing flare | Ce critère fixe la limite avant, là où il faut le plus de braquage à cabrer.
~ the highest stall speed | La vitesse de décrochage la plus forte apparaît au CG avant, pas arrière.
e Reculer le CG le rapproche du point neutre, où la stabilité statique longitudinale devient nulle.
? Après une perturbation à cabrer, le supplément de portance s'applique au point neutre. Si le CG est devant, il crée un moment à piquer qui ramène l'avion. S'il est au point neutre, plus aucun rappel. Derrière, l'avion diverge.
- Marge statique : distance entre le CG et le point neutre, en pourcentage de la corde. La limite arrière garde une marge positive.
! Limite avant : contrôlabilité. Limite arrière : stabilité. Un CG arrière consomme moins, d'où le carburant dans l'empennage de certains avions de ligne.
# mb03 | 01 | Taking off at a mass above the regulated take-off mass will:
+ increase the take-off speeds, the take-off distance and the stopping distance
~ increase the rate of climb | Le surplus de poussée est réparti sur une masse plus forte : le taux et la pente diminuent.
~ reduce the approach speed | VREF suit la vitesse de décrochage, qui augmente avec la masse.
~ increase the service ceiling | Le plafond diminue, car il faut plus de portance et donc plus de poussée à la même altitude.
e Plus de masse : décrochage plus rapide, accélération plus lente et plus d'énergie à dissiper.
? Une masse plus grande augmente la vitesse à atteindre et réduit l'accélération. Les deux effets s'ajoutent sur la distance.
= Distance ≈ [[V²|2a]]. V² est proportionnel à la masse, et a = [[force nette|masse]] diminue. La distance croît donc environ comme le carré de la masse : 10 % de masse en plus donnent à peu près 20 % de distance en plus.
! Une surcharge se paie partout : accélération, arrêt, montée, énergie des freins, structure.
# mb04 | 02 | The dry operating mass (DOM) includes:
+ the crew, crew baggage, catering and removable passenger service equipment
~ the usable fuel | Le carburant utilisable s'ajoute ensuite. DOM + carburant au décollage donne la masse en opération.
~ the passengers and their baggage | C'est la charge marchande. DOM + charge marchande donne la masse sans carburant.
~ the trip fuel but not the reserve fuel | Aucun carburant utilisable n'est compté dans la DOM.
e DOM : avion prêt pour un type de vol, sans carburant utilisable ni charge marchande.
? On construit la masse par étapes parce que chaque limite de structure s'applique à une étape différente : sans carburant, au décollage, à l'atterrissage.
- BEM, masse à vide de base : avion, carburant inutilisable, huile, équipements fixes. DOM = BEM + équipage + hôtellerie. ZFM = DOM + charge marchande. TOM = ZFM + carburant au décollage. LM = TOM − délestage.
! DOM + charge marchande = ZFM. DOM + carburant = masse en opération. Les deux chemins mènent à la TOM.
# mb05 | 02 | The maximum zero fuel mass (MZFM) exists mainly to limit:
+ the bending moment at the wing root
~ the load on the landing gear at touchdown | C'est le rôle de la masse maximale à l'atterrissage.
~ the brake energy at a rejected take-off | Cette limite entre dans la masse de décollage limitée par les performances.
~ the mass of fuel in the centre tank | Le carburant du réservoir central charge le fuselage comme le reste, mais la MZFM limite toute la masse hors carburant.
e Le carburant dans les ailes pèse vers le bas là où la portance tire vers le haut : il soulage l'emplanture.
? La portance est répartie le long de l'aile, mais la charge se concentre dans le fuselage. L'emplanture encaisse la différence sous forme de flexion. Le carburant d'aile réduit cette flexion. Réservoirs vides, elle est maximale : il faut donc plafonner la masse du fuselage.
! Au-dessus de la MZFM, tout ajout doit être du carburant. C'est pourquoi on vide le réservoir central avant ceux des ailes.
# mb06 | 02 | The traffic load is limited by the MZFM. Reducing the trip fuel will:
+ not allow any increase in traffic load
~ allow the same mass of extra passengers | Ce serait vrai si la MTOM était la limite. Ici, la limite ne contient pas de carburant.
~ allow half that mass of extra freight | Aucune règle de moitié : la charge maximale est MZFM − DOM, sans terme de carburant.
~ reduce the maximum traffic load | La limite reste identique, le carburant n'intervient pas.
e Charge maximale = MZFM − DOM. Le carburant n'apparaît pas dans cette différence.
? Chaque vol a trois plafonds, et seul le plus bas compte. Vol court : MZFM ou MLM. Vol long : MTOM.
= Trois candidats : MZFM − DOM, MTOM − DOM − carburant au décollage, MLM − DOM − carburant restant à l'atterrissage.
! Identifie d'abord la limite active. Changer un paramètre qui n'y figure pas ne sert à rien.
# mb07 | 02 | An aircraft would land above its maximum landing mass because of a short trip. The planner should:
+ reduce the take-off mass so that the landing mass is within limits
~ plan a higher final approach speed | La vitesse plus élevée aggrave l'énergie au toucher et ne change pas la limite de structure.
~ ignore it if the runway is long enough | La MLM est d'abord une limite de structure, indépendante de la longueur de piste.
~ move the load aft to reduce the stall speed | Le centrage ne modifie pas la masse. La limite reste dépassée.
e Masse maximale au décollage imposée par l'atterrissage = MLM + délestage.
? La MLM protège le train et la structure contre un toucher à une vitesse verticale de référence. La certification prévoit 10 ft/s à la MLM, et seulement 6 ft/s à la masse maximale au décollage.
! Sur un vol court avec beaucoup de carburant transporté, vérifie MLM + délestage. C'est la limite cachée du tankering.
# mb08 | 04 | An aircraft may use the fleet dry operating mass if its own dry operating mass differs from the fleet value by no more than:
+ 0.5% of the maximum landing mass
~ 5% of the maximum landing mass | Sur un avion de 65 t, cela ferait plus de 3 t d'écart. Le devis ne voudrait plus rien dire.
~ 1% of the maximum take-off mass | L'ordre de grandeur est trop large, et la référence retenue est la masse maximale à l'atterrissage.
~ 100 kg, whatever the aircraft type | La tolérance est proportionnelle à la taille de l'avion, pas une valeur fixe.
e Même tolérance pour le centrage : 0,5 % de la MAC autour de la valeur de flotte.
? Peser chaque avion et suivre sa masse propre est lourd. Une valeur commune suffit si les avions se ressemblent assez pour que l'erreur reste faible devant les marges du devis.
- Masse de flotte : moyenne des masses en ordre d'exploitation d'avions du même modèle et de même configuration, obtenue par des pesées par échantillon.
? Un avion s'alourdit avec les réparations, la peinture, l'humidité et la saleté. C'est pourquoi la pesée se répète : quatre ans au plus entre deux évaluations de flotte.
! Hors tolérance, l'avion sort de la flotte et utilise sa masse individuelle. Sa masse se met aussi à jour quand le cumul des changements dépasse 0,5 % de la MLM.
# mb09 | 04 | On an aircraft with 30 or more passenger seats, the "all adult" standard passenger mass, hand baggage included, on non-holiday flights is:
+ 84 kg
~ 76 kg | C'est la valeur « all adult » des charters de vacances.
~ 70 kg | C'est la valeur pour une passagère, quand on distingue femmes et hommes.
~ 88 kg | C'est la valeur pour un passager masculin, quand on fait cette distinction.
e 84 kg par adulte, 35 kg par enfant de 2 à 12 ans.
? Peser chaque passager est impossible en pratique. Des enquêtes donnent une moyenne, valable quand l'échantillon est assez grand pour que les écarts se compensent. C'est pourquoi les petits avions utilisent des valeurs plus prudentes ou une masse déclarée.
- Charter de vacances : vol faisant partie d'un forfait de voyage. Les passagers y sont statistiquement plus légers ou moins chargés, d'où 76 kg.
! 84 adulte, 35 enfant, bébé compté avec l'adulte s'il est sur ses genoux. Bagages en soute : 11 kg domestique, 13 kg Europe, 15 kg intercontinental, sur 20 sièges et plus.
# mb10 | 04 | A last minute change (LMC) to the load sheet:
+ is allowed only within the limits specified in the operations manual
~ is never allowed after the commander has signed | Elle est prévue par la réglementation. Le commandant doit en être informé et le document corrigé.
~ is unlimited if the take-off mass stays below the MTOM | Il faut aussi rester dans la tolérance prévue et vérifier le centrage et les autres limites.
~ must always be sent to the authority | Elle reste interne à l'exploitant, notée sur le devis de masse.
e Au-delà de la tolérance de l'exploitant, il faut refaire le document de masse et centrage.
? Un petit changement a un effet prévisible sur le CG. Au-delà d'un certain seuil, les hypothèses de l'enveloppe opérationnelle ne tiennent plus : on recalcule.
! Une LMC se note, se compare à la tolérance de l'OM, et se vérifie en masse et en centrage.
# mb11 | 05 | The moment of an item about the datum is:
+ its mass multiplied by its distance from the datum
~ its mass divided by its distance from the datum | Diviser donnerait un effet plus faible loin de la référence, contraire à la physique d'un levier.
~ its distance divided by its mass | Cette grandeur n'a pas de sens pour l'équilibre.
~ its mass multiplied by its distance from the CG only | On peut choisir le CG comme référence, mais la définition vaut pour toute référence choisie.
e Moment = masse × bras. Positif derrière la référence par convention habituelle.
? Le CG est le point où une seule masse, égale à la masse totale, ferait le même moment que toutes les masses séparées. On additionne donc les moments, puis on divise par la masse totale.
= CG = [[somme des moments|somme des masses]]. C'est une moyenne des bras, pondérée par les masses.
- Index : moment réduit par une constante, pour manipuler de petits nombres. Il est souvent compté depuis un point proche du CG usuel et décalé d'une constante.
! Changer de référence change tous les bras, mais jamais la position réelle du CG sur l'avion.
# mb12 | 05 | The CG is given as 25% MAC. This means that it lies:
+ at a quarter of the MAC behind its leading edge
~ at a quarter of the MAC ahead of its trailing edge | Les pourcentages se comptent toujours depuis le bord d'attaque. Un quart avant le bord de fuite ferait 75 %.
~ 25% of the fuselage length from the datum | La MAC est une corde de l'aile, sans rapport direct avec la longueur du fuselage.
~ 25% of the MAC ahead of the leading edge | Une position devant le bord d'attaque aurait une valeur négative.
e CG en % MAC = [[CG − LEMAC|MAC]] × 100, avec les deux positions prises depuis la même référence.
? Les qualités de vol dépendent de la position du CG par rapport à l'aile, pas par rapport au nez. L'exprimer en pourcentage de corde le rend comparable d'un avion à l'autre.
- MAC, corde aérodynamique moyenne : corde d'une aile rectangulaire équivalente, de même surface et de mêmes moments. LEMAC : position de son bord d'attaque.
! Retire LEMAC d'abord, divise ensuite. L'oubli de LEMAC est l'erreur classique.
# mb13 | 05 | Fuel in swept wings is used in flight, inner parts first. While the outer wing tanks remain full, the CG tends to:
+ move aft, as the remaining fuel is further back
~ move forward, as the aircraft becomes lighter | L'allègement seul ne déplace rien. C'est la position du carburant qui part qui compte.
~ stay fixed by design | Le constructeur limite le déplacement, mais il existe, d'où les courbes de vecteur carburant.
~ move laterally | Seul un déséquilibre entre les ailes gauche et droite déplacerait le CG latéralement.
e Aile en flèche : l'extrémité est plus en arrière que l'emplanture.
? Retirer une masse située devant le CG déplace le CG vers l'arrière, et l'inverse. Dans une aile en flèche, le carburant intérieur est plus en avant, le carburant extérieur plus en arrière.
= Δ CG = [[m × d|M − m]], avec d la distance entre la masse retirée et le CG. Le sens est opposé au côté où se trouvait la masse.
! Le CG doit rester dans l'enveloppe pendant tout le vol : vérifie au décollage, à l'atterrissage et sans carburant.
# mb14 | 05 | A mass is moved from the forward to the aft hold. The CG shift is equal to:
+ the mass moved × the distance moved, divided by the total mass
~ the mass moved × the distance moved, divided by the mass moved | Le résultat serait la distance elle-même : toute l'avion ferait le même déplacement que la caisse.
~ the total mass × the distance moved, divided by the mass moved | Le rapport est inversé : une petite caisse déplacerait énormément le CG.
~ the distance moved, divided by the total mass | Il manque la masse déplacée, et l'unité n'est plus une longueur.
e La masse totale est inchangée, seul le moment varie.
= Moment total avant : M × CG. Après : M × CG + m × d. On divise par M, resté le même : le déplacement vaut [[m × d|M]].
? Le CG se déplace dans le même sens que la charge, dans la proportion de sa part dans la masse totale. Une caisse de 1 % de la masse, déplacée de 10 m, fait bouger le CG de 10 cm.
! Déplacer : diviser par M. Ajouter : diviser par M + m. Retirer : diviser par M − m.
# mb15 | 05 | An operational CG envelope is narrower than the certified envelope in order to:
+ cover passenger seating, fuel movement and other loading uncertainties
~ improve the aircraft appearance on the ramp | Aucun rapport avec l'exploitation.
~ allow a higher maximum take-off mass | Restreindre le centrage n'augmente pas les masses structurales.
~ remove the need for a load sheet | Le document reste exigé en transport commercial.
e Les marges couvrent ce que le devis de masse ne connaît pas exactement.
? Le devis suppose une répartition moyenne des passagers par zone. Dans la réalité, ils choisissent les hublots ou l'avant, l'équipage et les chariots se déplacent, le train rentre, le carburant bouge. Chaque effet est chiffré puis retiré des limites certifiées.
! On planifie avec l'enveloppe opérationnelle. L'enveloppe certifiée reste la limite de l'avion en vol.
# mb16 | 06 | A wide, light pallet is placed under a heavy crate mainly to:
+ spread the load over a larger floor area
~ increase the running load | Une palette plus longue réduit au contraire la charge par mètre de longueur.
~ reduce the total mass | La palette ajoute sa propre masse.
~ move the CG of the aircraft forward | Le CG dépend de la position et de la masse de l'ensemble, pas de la surface d'appui.
e Charge répartie = [[masse|surface d'appui]]. Doubler la surface divise la charge par deux.
? Le plancher peut céder localement même si l'avion est loin de sa masse maximale. On vérifie donc trois limites : la masse totale du compartiment, la charge par surface et la charge par longueur.
- Charge linéaire : masse par mètre dans le sens du fuselage. Elle protège les cadres du fuselage, alors que la charge par m² protège les panneaux du plancher.
! Trop de kg/m² : augmente la surface. Trop de kg/m : allonge l'appui dans l'axe du fuselage.
# mb17 | 06 | Freight shifts aft at rotation because its restraint fails. The most critical consequence is:
+ a strong nose-up pitch that the elevator may not control
~ a nose-down pitch that lengthens the take-off run | Une charge qui recule cabre l'avion.
~ a lower stall speed that improves safety | La vitesse de décrochage baisse à peine, et la perte de contrôle en tangage domine.
~ a roll towards the critical engine | Le glissement est longitudinal. Il agit sur le tangage.
e Le CG passe derrière la limite arrière au moment où l'assiette et la poussée tirent déjà la charge vers l'arrière.
? À la rotation, l'assiette et l'accélération entraînent la charge vers la queue. Le CG recule, la stabilité disparaît, l'incidence augmente et l'avion décroche. L'accident du 747 cargo de Bagram, en 2013, a commencé par des véhicules mal arrimés.
! L'arrimage est dimensionné par direction : la plus forte exigence est vers l'avant, mais c'est le glissement arrière qui fait perdre le contrôle au décollage.
# mb18 | 06 | Compared with the planned loading, the CG is much further forward than the crew believes and the stabiliser is set for the planned CG. At rotation the aircraft will:
+ be slow to rotate, with high stick force
~ rotate by itself before VR | C'est l'effet d'un CG plus arrière que prévu, ou d'un trim trop à cabrer.
~ rotate normally, since the trim corrects the error | Le calage du stabilisateur est choisi pour un CG donné. Il devient faux avec le CG réel.
~ yaw towards the heavier side | Le centrage longitudinal n'agit pas sur le lacet.
e Le trim affiché n'est pas assez à cabrer pour le CG réel.
? Le calage du stabilisateur au décollage place l'avion près de l'équilibre à V2. Si le CG est plus avant, il manque du moment à cabrer, que tu dois fournir avec la profondeur. La distance augmente.
! Une rotation lourde ou spontanée est un signe d'erreur de masse ou de centrage. Compare toujours le trim calculé et une valeur habituelle pour le vol.
# mc01 | 02 | The zero fuel mass (ZFM) is:
+ the dry operating mass plus the traffic load, without usable fuel
~ the take-off mass minus the trip fuel | C'est la masse à l'atterrissage.
~ the dry operating mass plus the take-off fuel | C'est la masse en opération.
~ the basic empty mass plus the crew | Cela mène vers la DOM, avant la charge marchande.
e Sa limite, la MZFM, protège l'emplanture de l'aile en flexion.
? C'est l'étape du calcul où seule la structure intervient : le carburant ajouté dans les ailes ensuite soulage la flexion.
! ZFM = DOM + charge marchande. ZFM + carburant au décollage = TOM.
# mc02 | 02 | The regulated take-off mass (RTOM) is:
+ the lowest of the performance limited and structural limited take-off masses
~ the highest mass certified by the manufacturer | C'est la MTOM structurale. La piste du jour peut imposer moins.
~ the actual mass at brake release | C'est la TOM réelle, qui doit rester sous la RTOM.
~ the sum of the zero fuel mass and the trip fuel | Il manque les réserves, et une masse réelle n'est pas une limite.
e Piste, montée, obstacles, freins, pneus, structure : la plus basse des limites gagne.
? La MTOM structurale est fixe. La limite de performance change à chaque vol avec la piste, la température, le vent et l'état de la surface.
! La masse réelle au décollage doit être inférieure à la RTOM, et la masse à l'atterrissage doit aussi rester dans ses limites.
# mc03 | 05 | Which formula gives the CG position in % MAC?
+ [[CG − LEMAC|MAC]] × 100
~ [[CG|MAC]] × 100 | LEMAC manque. Le résultat dépasserait souvent 100 %.
~ [[LEMAC − CG|MAC]] × 100 | Le signe est inversé : un CG derrière le bord d'attaque donnerait une valeur négative.
~ [[CG − LEMAC|CG]] × 100 | On rapporte la distance à la longueur de la corde, pas à la position du CG.
e Les trois longueurs dans la même unité, les deux positions depuis la même référence.
= On mesure d'abord la distance derrière le bord d'attaque de la corde moyenne, puis on la rapporte à la longueur de cette corde.
! Dans l'autre sens : CG = LEMAC + [[% MAC × MAC|100]].
# mc04 | 01 | What are the effects of an aft CG, within limits?
+ Lower stability, lower stick forces, lower stall speed and better range
~ Higher stability, higher stick forces and better range | La stabilité et les efforts diminuent quand le CG se rapproche du point neutre.
~ Lower stability, higher stall speed and shorter range | L'aile porte moins avec un CG arrière : la vitesse de décrochage et la traînée baissent.
~ Higher stability, higher stall speed and shorter range | Ce sont les effets d'un CG avant.
e L'empennage pousse moins vers le bas, donc l'aile porte moins.
? Portance de l'aile = poids + déportance. Quand le CG recule, la déportance diminue, et avec elle la portance à produire et la traînée induite.
! CG arrière : économe et vif. Trop arrière : instable. La reprise de vrille devient aussi plus difficile.
# mc05 | 06 | Running load and distribution load are respectively:
+ mass per unit length of fuselage, and mass per unit floor area
~ mass per unit floor area, and mass per unit length of fuselage | Les deux définitions sont inversées.
~ mass of the cargo in flight, and mass on the ground | La masse est la même. Ces limites décrivent la façon dont elle s'appuie.
~ total mass of the hold, and mass per container | Ce sont d'autres limites, à vérifier en plus.
e kg/m pour les cadres, kg/m² pour les panneaux.
= Charge linéaire = [[masse|longueur dans l'axe]]. Charge surfacique = [[masse|surface d'appui]].
? Une caisse étroite posée en travers a une petite longueur dans l'axe : sa charge linéaire est forte. La tourner dans l'axe peut suffire à respecter la limite, sans changer la charge au m².
! Vérifie les deux, et la masse totale du compartiment.
# gmb1
? L'enveloppe croise deux grandeurs. Le CG déplace le point à gauche ou à droite, la masse le déplace en hauteur. Un point doit être dans le contour, pas seulement entre les limites extrêmes de chaque axe.
? Les bords inclinés viennent de la physique : à forte masse, un CG très avant demanderait plus de profondeur que disponible, et chargerait trop la roulette de nez.
! Trace les points au décollage et sans carburant. La ligne qui les relie montre le trajet du CG pendant le vol.
# gmb2
? Le bord gauche est la limite avant : contrôlabilité et charge du train avant. Le bord droit est la limite arrière : stabilité. Le bord supérieur est la masse maximale.
! Lis le centrage puis la masse. Dépasser une seule des deux suffit à interdire le vol.
# gmb3
@ levier
= Un moment est l'effet de levier d'une masse autour de la référence : masse × bras. La masse totale placée au CG doit produire le même moment que toutes les masses réunies. D'où CG = [[somme des moments|somme des masses]].
? Le résultat doit tomber entre le plus petit et le plus grand bras, et près de la masse la plus lourde. C'est ton contrôle rapide.
! Fais un tableau masse, bras, moment. Additionne les deux colonnes utiles, puis divise une seule fois.
# gmb4
= On mesure la distance derrière le bord d'attaque de la MAC, puis on la rapporte à sa longueur : % MAC = [[CG − LEMAC|MAC]] × 100.
- LEMAC : position du bord d'attaque de la corde moyenne par rapport à la référence de l'avion.
? Un avion de ligne vole le plus souvent entre 15 et 35 % MAC. Un résultat de 400 % signifie que LEMAC a été oublié.
! Soustraire, diviser, multiplier par 100.
# gmb5
@ levier
= Le moment total augmente de m × d. La masse totale M ne change pas, donc le CG avance de [[m × d|M]] dans le sens du déplacement.
? L'effet est proportionnel à la part de la charge dans la masse totale. C'est pourquoi un déplacement de passagers compte beaucoup sur un petit avion et peu sur un gros.
! Pour savoir combien déplacer, retourne la formule : m = [[M × Δ CG|d]].
# gmb6
@ levier
= Prends l'ancien CG comme référence : le moment de l'avion y est nul, il ne reste que celui de la charge, m × d. On divise par la nouvelle masse : [[m × d|M + m]].
? La charge est ajoutée, donc la masse totale au dénominateur doit la contenir. L'oubli de m donne un résultat légèrement trop grand.
! Bras mesuré depuis l'ancien CG, masse nouvelle au dénominateur.
# gmb7
= Chaque limite vaut pour une masse différente. On les ramène toutes à une masse sans carburant : MZFM telle quelle, MTOM moins le carburant au décollage, MLM moins le carburant restant à l'atterrissage.
? La plus petite des trois est la seule qui compte. En retirant la DOM, on obtient la charge marchande possible.
- Carburant au décollage : tout le carburant à bord au lâcher des freins. Délestage (trip fuel) : la part brûlée entre le décollage et l'atterrissage.
! Trois lignes, toujours dans le même ordre, puis la plus faible moins la DOM.
# gmb8
= Charge surfacique = [[masse|surface d'appui]]. À masse égale, elle diminue quand la surface augmente.
? La limite protège les panneaux de plancher contre l'enfoncement. La masse de la palette s'ajoute ensuite à la charge, mais sa surface compense largement.
! Pour trouver la surface minimale : [[masse totale|limite en kg/m²]].
`);
