// 081 Principes du vol : questions, exercices et leçons.
ATPL.subject('081','Principes du vol','Principles of flight (aeroplanes)',90,46,{
'01':'Aérodynamique subsonique','02':'Haute vitesse','03':'Décrochage','04':'Stabilité','05':'Commandes de vol','06':'Limites','07':'Hélices','08':'Mécanique du vol'});
{
const{ri,pick,n,fr}=ATPL.h,{T:t0,L:l0,badge}=ATPL.fig,I='#1d1a16',B='#1c5fc4',R='#c0251b',V='#2a7a3b',G=(...a)=>ATPL.gen('081',...a);
const T=(x,y,s,o={})=>t0(x,y,s,{f:I,s:12,...o}),L=(a,b,c=I,w=2,x='')=>l0(a,b,c,w,x),D='stroke-dasharray="6 5"';
const S=(w,h,b,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="max-width:560px"><rect width="${w}" height="${h}" rx="12" fill="#f6f1e4"/>${b}</svg>`;
const foil='M60 120C64 84 120 70 180 74C250 80 310 106 350 122C300 128 220 134 150 138C96 142 58 142 60 120Z';
G('gae1','01','img','Géométrie du profil',()=>{const N={A:['leading edge',"point le plus en avant du profil"],B:['trailing edge','point arrière, où les deux écoulements se rejoignent'],C:['chord line','droite du bord d\'attaque au bord de fuite'],D:['camber line','ligne à égale distance de l\'extrados et de l\'intrados']},k=pick([...'ABCD']);
 return{fig:S(400,190,`<path d="${foil}" fill="#d9e6f5" stroke="${I}" stroke-width="3"/>${L([60,120],[350,122],R,2,D)}<path d="M60 120Q170 88 350 122" fill="none" stroke="${V}" stroke-width="2.5"/>${badge('A',36,120)}${badge('B',374,122)}${L([240,121],[250,160],I,1.5)}${badge('C',252,170)}${L([170,104],[170,46],I,1.5)}${badge('D',170,40)}`,'Aerofoil section'),q:`Which letter shows the ${N[k][0]}?`,letters:[...'ABCD'],ok:k,ex:`${k} : ${N[k][1]}.`}});
G('gae2','03','img','Courbes de portance',()=>{const N={A:['slats extended','même pente, mais l\'incidence de décrochage et le CL maximal augmentent'],B:['trailing edge flaps extended','courbe décalée vers le haut et la gauche, incidence de décrochage un peu plus faible'],C:['the clean wing','courbe de base'],D:['the clean wing with ice on the leading edge','décrochage plus tôt et CL maximal réduit']},k=pick([...'ABCD']);
 const c=(p,col)=>`<path d="${p}" fill="none" stroke="${col}" stroke-width="3"/>`;
 return{fig:S(400,280,`${L([70,20],[70,250],I,2.5)}${L([30,230],[385,230],I,2.5)}${T(76,30,'CL',{a:'start'})}${T(380,250,'Angle of attack',{a:'end'})}${c('M70 210L220 105Q240 92 256 112',I)}${c('M220 105L286 58Q306 44 322 66',B)}${c('M70 146L176 72Q198 56 214 80',V)}${c('M70 210L170 140Q186 131 202 152',R)}${badge('A',336,60)}${badge('B',150,62)}${badge('C',274,118)}${badge('D',218,164)}`,'Lift curves'),q:`Which curve is for ${N[k][0]}?`,letters:[...'ABCD'],ok:k,ex:`${k} : ${N[k][1]}.`}});
G('gae3','06','img','Diagramme de manœuvre',()=>{const N={A:['stall at 1 g, VS1','décrochage à facteur de charge 1'],B:['design manoeuvring speed VA','croisement de la courbe de décrochage et de la limite positive'],C:['design dive speed VD','bord droit du domaine de calcul'],D:['stall boundary','courbe où l\'aile décroche avant d\'atteindre la limite de charge']},k=pick([...'ABCD']),x=v=>50+v*.9,y=g=>170-g*46;
 const cur=Array.from({length:18},(_,i)=>i*10).map(v=>`${x(v).toFixed(1)} ${y((v/107.5)**2).toFixed(1)}`).join('L');
 return{fig:S(400,270,`${L([50,20],[50,250],I,2.5)}${L([50,170],[390,170],I,2)}<path d="M${cur}L${x(170)} ${y(2.5)}H${x(350)}V${y(0)}L${x(290)} ${y(-1)}H${x(130)}Q${x(80)} ${y(-.3)} ${x(0)} ${y(0)}" fill="#2a7a3b18" stroke="${V}" stroke-width="3"/>${[2.5,1,-1].map(g=>T(44,y(g)+4,g===-1?'−1':g,{a:'end'})).join('')}${L([50,y(1)],[385,y(1)],'#9c927e',1.5,D)}${T(56,24,'Load factor',{a:'start'})}${T(386,190,'EAS',{a:'end'})}${badge('A',x(107.5),y(1))}${badge('B',x(170),y(2.5))}${badge('C',x(350),y(1.6))}${badge('D',x(130),y(1.46))}`,'V-n diagram'),q:`Which letter shows the ${N[k][0]}?`,letters:[...'ABCD'],ok:k,ex:`${k} : ${N[k][1]}.`}});
G('gae4','02','img','Écoulement transsonique',()=>{const N={A:['supersonic flow region','l\'air accélère au-dessus de Mach 1 sur l\'extrados'],B:['normal shock wave','la vitesse y repasse brutalement en subsonique, la pression monte'],C:['separated flow behind the shock','la couche limite décolle sous la hausse de pression']},k=pick([...'ABC']);
 return{fig:S(400,190,`<path d="M100 82Q160 26 222 76Z" fill="#c0251b33"/><path d="${foil}" fill="#d9e6f5" stroke="${I}" stroke-width="3"/>${L([222,78],[222,22],R,5)}<path d="M226 78q14-16 26 2t26 4t26 8t26 8" fill="none" stroke="${B}" stroke-width="3"/>${T(20,40,'M 0.80',{a:'start',b:1})}${L([20,56],[70,56],B,3)}${badge('A',164,52)}${badge('B',222,20)}${badge('C',300,78)}`,'Transonic flow over a wing'),q:`Which letter shows the ${N[k][0]}?`,letters:[...'ABC'],ok:k,ex:`${k} : ${N[k][1]}.`}});
G('gae5','08','calc','Décrochage en virage',()=>{const v=ri(50,130,5),b=pick([30,45,60]),c=Math.cos(b*Math.PI/180),r=v/Math.sqrt(c);return{q:`The stall speed in level flight is ${v} kt. What is it in a level ${b}° banked turn?`,num:r,tol:1.5,unit:'kt',ex:`Facteur de charge : n = [[1|cos ${b}°]] = ${fr(1/c,2)}.\nRacine : √${fr(1/c,2)} = ${fr(1/Math.sqrt(c),2)}.\nVitesse de décrochage : ${v} × ${fr(1/Math.sqrt(c),2)} = ${n(r)} kt.`}});
G('gae6','08','calc','Rayon de virage',()=>{const v=ri(120,300,20),b=pick([20,25,30]),ms=v*.51444,t=Math.tan(b*Math.PI/180),r=ms*ms/(9.81*t);return{q:`TAS ${v} kt, bank ${b}°. Calculate the turn radius in metres.`,num:r,tol:r*.02,unit:'m',ex:`Vitesse : ${v} × 0,514 = ${fr(ms)} m/s.\ntan ${b}° = ${fr(t,3)}.\nRayon = [[V²|g × tan φ]] = [[${n(ms*ms)}|9,81 × ${fr(t,3)}]] = ${n(r)} m.`}});
G('gae7','01','calc','Portance et vitesse',()=>{const a=pick([1.1,1.2,1.3,1.5,2]);return{q:`At constant angle of attack and density, the speed is multiplied by ${a}. By how many percent does the lift increase?`,num:(a*a-1)*100,tol:1,unit:'%',ex:`Portance = [[ρ × V² × S × CL|2]] : seule V change.\nRapport des portances : ${fr(a)}² = ${fr(a*a,2)}.\nAugmentation : ${n((a*a-1)*100)} %.`}});
G('gae8','08','calc','Plané',()=>{const f=ri(9,18),h=ri(2,8)*1000,v=f*h/6076;return{q:`Glide ratio ${f}:1, height ${n(h)} ft, nil wind. What ground distance can be covered?`,num:v,tol:.6,unit:'NM',ex:`Finesse = [[distance|hauteur perdue]].\nDistance : ${f} × ${n(h)} = ${n(f*h)} ft.\nEn NM : [[${n(f*h)}|6 076]] = ${fr(v)} NM.`}});
G('gae9','08','calc','Facteur de charge et inclinaison',()=>{const b=pick([15,25,30,40,45,50,60]),v=1/Math.cos(b*Math.PI/180);return{q:`What is the load factor in a level coordinated turn at ${b}° of bank?`,num:v,tol:.03,unit:'g',ex:`En palier, la composante verticale équilibre le poids : L × cos φ = W.\nDonc n = [[L|W]] = [[1|cos ${b}°]] = [[1|${fr(Math.cos(b*Math.PI/180),3)}]] = ${fr(v,2)}.`}});
}
ATPL.bloc('081',String.raw`
# ae01 | 01 | In a low speed flow through a converging duct:
+ velocity increases and static pressure decreases
~ velocity increases and static pressure increases | La pression totale est constante : si la partie dynamique monte, la statique doit baisser.
~ velocity decreases and static pressure increases | C'est le cas d'un conduit divergent en subsonique.
~ velocity and static pressure are both unchanged | Le débit massique étant conservé, une section plus petite impose une vitesse plus grande.
e Continuité pour la vitesse, Bernoulli pour la pression.
? L'air qui entre doit sortir. À densité presque constante, une section réduite oblige l'air à aller plus vite. L'énergie nécessaire vient de la pression statique, qui diminue.
= Continuité : A × V = constante. Bernoulli : Ps + ½ρV² = constante. Ces formules supposent un écoulement sous Mach 0,4 environ, sans frottement.
! Section plus petite : plus vite, pression statique plus basse. En supersonique, c'est l'inverse.
v b | The static pressure in a subsonic duct rises along the flow. The duct is therefore:
+ diverging
~ converging | En convergent, l'air accélère et la pression statique baisse.
~ of constant section without friction | Sans frottement ni changement de section, rien ne change.
~ converging, then of constant section | La première partie ferait baisser la pression.
# ae02 | 01 | The angle of attack is the angle between:
+ the chord line and the relative airflow
~ the chord line and the longitudinal axis of the aircraft | C'est l'angle de calage de l'aile, fixé par la construction.
~ the longitudinal axis and the horizon | C'est l'assiette. Elle peut être nulle avec une forte incidence, en descente.
~ the camber line and the horizontal | Le vent relatif, et non l'horizontale, détermine l'écoulement.
e Incidence : l'aile face à l'air. Assiette : l'avion face à l'horizon.
? L'aile ne connaît que l'air qui arrive sur elle. C'est pourquoi un avion peut décrocher à toute assiette et à toute vitesse.
= En ailes horizontales : assiette = pente + incidence, si l'axe de l'avion sert de référence.
! Approche à −3° de pente et 2° d'assiette : l'incidence est de 5°.
v b | An aircraft descends on a 3° path with a pitch attitude of 4° nose up. Its angle of attack, relative to its longitudinal axis, is:
+ 7°
~ 1° | On ajoute la pente de descente à l'assiette, on ne la soustrait pas.
~ 4° | Ce serait vrai en palier.
~ 3° | C'est la valeur de la pente de trajectoire.
# ae03 | 01 | At constant weight in level flight, if the speed is doubled, the lift coefficient required is:
+ one quarter
~ one half | Il faudrait que la portance suive la vitesse, alors qu'elle suit son carré.
~ doubled | Il faudrait alors huit fois plus de portance que nécessaire.
~ unchanged | La portance serait multipliée par quatre et l'avion monterait.
e L = [[ρ × V² × S × CL|2]], avec L égale au poids.
= Le produit V² × CL doit rester constant. V² est multiplié par 4, donc CL est divisé par 4.
? En pratique, accélérer en palier oblige à pousser sur le manche pour diminuer l'incidence. Ralentir oblige à tirer, jusqu'au CL maximal.
! En palier, chaque vitesse indiquée correspond à une seule incidence, pour une masse donnée.
v b | In level flight the lift coefficient is reduced to 0.25 of its first value. Compared with the first speed, the new speed is:
+ 2 times
~ 4 times | Le carré de 4 donnerait 16 fois plus de portance à CL égal.
~ 0.5 times | Voler plus lentement demande un CL plus fort, pas plus faible.
~ 1.4 times | √2 correspond à un CL divisé par 2.
# ae04 | 01 | Induced drag, for a given aircraft in level flight, decreases when:
+ speed increases
~ mass increases | Plus de portance crée des tourbillons plus forts : la traînée induite augmente avec le carré de la masse.
~ aspect ratio decreases | Un allongement plus faible concentre l'effet des extrémités et augmente la traînée induite.
~ bank angle increases | En virage, le facteur de charge augmente la portance nécessaire.
e Traînée induite proportionnelle à [[1|V²]] en palier.
? L'aile crée une surpression dessous et une dépression dessus. En bout d'aile, l'air contourne l'extrémité et forme des tourbillons. Ils dévient l'écoulement vers le bas et inclinent la portance vers l'arrière : cette composante est la traînée induite.
= CDi = [[CL²|π × e × A]], avec A l'allongement et e le facteur d'Oswald. En palier, CL varie comme [[1|V²]], donc la force Di varie comme [[1|V²]].
! Lent, lourd, propre : c'est là que la traînée induite et la turbulence de sillage sont maximales.
v b | Winglets improve efficiency mainly by reducing:
+ induced drag
~ skin friction drag | Ils ajoutent de la surface, donc un peu de frottement.
~ wave drag | Elle dépend du Mach, de la flèche et du profil.
~ interference drag at the wing root | Elle se traite par les carénages d'emplanture.
v c | Which aircraft has the highest induced drag in level flight?
+ heavy, slow, with a low aspect ratio
~ light, fast, with a high aspect ratio | Les trois facteurs la réduisent.
~ heavy, fast, with a high aspect ratio | La vitesse et l'allongement compensent en grande partie la masse.
~ light, slow, with a high aspect ratio | La faible masse et le grand allongement la limitent.
# ae05 | 01 | At the minimum drag speed VMD:
+ induced drag equals parasite drag
~ induced drag is zero | Elle ne disparaît qu'à portance nulle.
~ parasite drag is a minimum | La traînée parasite diminue toujours quand on ralentit.
~ the power required is a minimum | C'est à VMP, plus lente : environ 0,76 VMD.
e À VMD, la finesse est maximale.
= Traînée = aV² + [[b|V²]]. La somme est minimale quand les deux termes sont égaux. C'est une propriété de toute somme dont le produit est constant.
? Sous VMD, ralentir augmente la traînée. Si la poussée ne change pas, l'avion ralentit encore : c'est l'instabilité de vitesse du second régime.
! VMD : meilleure finesse. Elle augmente avec la masse, comme √masse, mais la finesse maximale ne change pas.
v b | Flying below VMD at constant thrust in level flight, a small loss of speed will:
+ increase drag, so the speed tends to fall further
~ decrease drag, so the speed recovers | C'est le comportement au-dessus de VMD, où la vitesse est stable.
~ leave the drag unchanged | La courbe de traînée n'est plate qu'à VMD exactement.
~ decrease induced drag | La traînée induite augmente quand on ralentit.
# ae06 | 01 | An aircraft enters ground effect during landing. At constant angle of attack:
+ lift increases and induced drag decreases
~ lift decreases and induced drag increases | C'est ce qui arrive en quittant l'effet de sol après l'envol.
~ lift and induced drag both increase | Le sol réduit la déflexion, donc la portance s'incline moins vers l'arrière.
~ only parasite drag changes | L'effet passe par les tourbillons d'extrémité, donc par la traînée induite.
e Sensible sous une envergure de hauteur, fort sous une demi-envergure.
? Le sol empêche les tourbillons de se développer et réduit la déflexion vers le bas. L'incidence effective augmente et la traînée induite baisse. L'avion flotte, surtout avec une vitesse excessive et des ailes basses.
? L'empennage reçoit moins de déflexion : il pousse moins vers le bas, d'où une tendance à piquer.
! À l'atterrissage : flottement. Au décollage : un avion trop lourd peut décoller dans l'effet de sol et ne plus monter ensuite.
v b | An overloaded aircraft lifts off early, then fails to climb above a few feet. The best explanation is:
+ induced drag rises as it leaves ground effect
~ lift rises as it leaves ground effect | Au contraire, il faut plus d'incidence pour la même portance.
~ thrust falls sharply above 10 ft | La poussée ne change pas sur quelques mètres.
~ parasite drag doubles above the ground | Elle dépend de la vitesse, pas de la hauteur.
# ae07 | 03 | A wing always stalls when:
+ its critical angle of attack is exceeded
~ its speed falls below VS1 | VS1 vaut à 1 g pour une masse donnée. En ressource, l'aile décroche plus vite.
~ its pitch attitude exceeds 15° | L'assiette ne dit rien sur le vent relatif.
~ the engine power is reduced | La puissance change la vitesse de décrochage, pas l'incidence critique de façon notable.
e Environ 15 à 20° pour un profil classique sans dispositif.
? Quand l'incidence augmente, le gradient de pression adverse sur l'extrados devient trop fort. La couche limite n'a plus l'énergie pour avancer, elle décolle, la portance chute et la traînée augmente.
! On sort d'un décrochage en réduisant l'incidence, quelle que soit l'assiette. La perte de hauteur vient après.
v b | Which statement about the stall is correct?
+ It can occur at any airspeed and any attitude
~ It can occur only at low airspeed | Une ressource brutale à grande vitesse peut dépasser l'incidence critique.
~ It can occur only with the nose above the horizon | En piqué, une forte traction sur le manche suffit.
~ It can occur only without power | Le décrochage avec puissance existe, souvent avec un départ en roulis.
# ae08 | 03 | The stall speed in level flight increases when:
+ mass increases or bank angle increases
~ flaps are extended | Les volets augmentent le CL maximal, donc la vitesse de décrochage baisse.
~ the CG moves aft | La déportance diminue, l'aile porte moins, la vitesse de décrochage baisse.
~ thrust increases on a propeller aircraft | Le souffle et la composante verticale de la traction abaissent la vitesse de décrochage.
e VS suit √n et √masse.
= À l'incidence critique, n × W = [[ρ × VS² × S × CLmax|2]]. Donc VS est proportionnelle à √(n × W).
? Une masse 20 % plus forte donne 10 % de plus sur VS. Une inclinaison de 60° double la portance nécessaire : VS est multipliée par 1,41.
! +20 % de masse : +10 % de VS. 45° : +19 %. 60° : +41 %.
v b | An aircraft stalls at 100 kt at 50 000 kg. At 60 500 kg, same configuration, it stalls at about:
+ 110 kt
~ 121 kt | Ce serait une variation directement proportionnelle à la masse.
~ 105 kt | L'effet est plus fort : √1,21 = 1,10.
~ 100 kt | Seule l'incidence critique reste la même.
v c | To reduce the stall speed, the most effective change is to:
+ extend slats and flaps
~ move the CG forward | La déportance augmente, donc la vitesse de décrochage aussi.
~ increase the bank angle | Le facteur de charge augmente, donc la vitesse de décrochage aussi.
~ allow frost to form on the wing | La rugosité réduit le CL maximal et fait décrocher plus tôt.
# ae09 | 03 | On a swept wing without protection, the stall tends to start:
+ at the wing tips, causing a nose-up pitch
~ at the wing root, causing a nose-down pitch | C'est le comportement recherché, naturel sur une aile rectangulaire.
~ at the wing root, causing a nose-up pitch | Perdre la portance intérieure, plus en avant, ferait plutôt piquer.
~ uniformly along the span | La flèche fait glisser la couche limite vers l'extrémité, donc la répartition n'est pas uniforme.
e Extrémités plus en arrière : leur perte de portance avance le centre de poussée.
? La composante de vitesse le long de l'aile entraîne la couche limite vers l'extrémité, où elle s'épaissit. De plus, les bouts sont plus chargés. Le décrochage y commence, le centre de poussée avance et l'avion cabre : l'incidence augmente encore.
- Solutions : vrillage négatif vers l'extrémité, becs, cloisons, générateurs de tourbillons, et protection par vibreur et pousseur de manche.
! Flèche : bonne en croisière rapide, mauvaise au décrochage.
v b | Washout, a lower incidence at the wing tip than at the root, is used mainly to:
+ make the root stall first and keep aileron control
~ increase the critical Mach number | C'est le rôle de la flèche et des profils supercritiques.
~ increase the stall speed | Ce serait un défaut, pas un but.
~ reduce adverse yaw in the cruise | Le lacet inverse se traite par les ailerons différentiels, les spoilers ou les ailerons Frise.
# ae10 | 03 | In a deep stall, on a T-tail aircraft:
+ the tailplane lies in the wake of the stalled wing and the elevator loses effectiveness
~ the elevator becomes over-sensitive | Dans un sillage lent et turbulent, la gouverne perd au contraire son efficacité.
~ the wing regains lift by itself | L'avion reste stabilisé à très forte incidence, avec un fort taux de descente.
~ the nose drops sharply | Un empennage bas donne ce comportement favorable. En T, il manque.
e C'est pourquoi un pousseur de manche agit avant le décrochage.
? À faible incidence, l'empennage en T est hors du sillage. À très forte incidence, le sillage monte jusqu'à lui. Sans autorité à piquer, l'avion peut rester bloqué.
! Prévention plutôt que sortie : vibreur, puis pousseur de manche.
v b | A stick pusher is fitted mainly on aircraft whose:
+ natural stall behaviour is unacceptable or whose stall may be unrecoverable
~ cruise speed exceeds Mach 0.7 | Le Mach de croisière ne détermine pas cette obligation.
~ elevator is manually operated | Le type de commande n'est pas le critère.
~ stall is preceded by strong natural buffet | Un avertissement naturel net réduit au contraire le besoin d'un système artificiel.
# ae11 | 02 | The critical Mach number (Mcrit) is the:
+ free stream Mach number at which the local flow first reaches Mach 1
~ Mach number at which the whole flow is supersonic | C'est bien plus haut, au-dessus de Mach 1,2 à 1,3.
~ maximum operating Mach number | MMO est une limite d'exploitation, souvent un peu supérieure à Mcrit.
~ Mach number at which the shock reaches the trailing edge | Cela arrive près de Mach 1, bien après Mcrit.
e Les ondes de choc et la traînée d'onde apparaissent un peu au-dessus.
? L'air accélère sur l'extrados. L'aile vole à Mach 0,75, mais l'air y passe déjà à Mach 1 au point le plus rapide. Augmenter l'incidence accélère encore l'air, donc abaisse Mcrit.
- MDD : Mach de divergence de traînée, où le coefficient de traînée augmente très vite.
! Flèche, profil mince et profil supercritique augmentent Mcrit. Incidence et facteur de charge le diminuent.
v b | Mcrit of a given wing is reduced by:
+ increasing the angle of attack
~ increasing the sweep angle | Seule la composante normale au bord d'attaque accélère : Mcrit augmente.
~ using a thinner section | Moins de survitesse sur l'extrados : Mcrit augmente.
~ flying at a lower mass | Moins d'incidence, donc Mcrit augmente.
# ae12 | 02 | Mach tuck is a nose-down tendency caused mainly by:
+ the rearward movement of the centre of pressure as speed increases in the transonic range
~ a forward movement of the CG as fuel burns | Le carburant déplace le CG lentement, sans lien avec le Mach.
~ an increase in elevator effectiveness | L'efficacité des gouvernes baisse derrière une onde de choc.
~ icing of the tailplane | Le givrage peut faire piquer, mais à basse vitesse et volets sortis.
e Compensé automatiquement par le Mach trim.
? L'onde de choc recule quand le Mach augmente, et la zone de forte dépression recule avec elle. Le centre de poussée passe d'environ 25 % à près de 50 % de la corde. Le décollement réduit aussi la déflexion sur l'empennage.
? L'avion pique, donc accélère, donc pique encore : la stabilité en vitesse disparaît.
! Panne du Mach trim : Mach limité par le manuel.
v b | The Mach trim system is installed to:
+ keep longitudinal stability with speed at high Mach numbers
~ keep the Mach number constant in the climb | C'est le rôle du pilote automatique ou de l'automanette.
~ prevent Dutch roll | C'est le rôle de l'amortisseur de lacet.
~ raise the critical Mach number | Il corrige l'effet, il ne change pas l'écoulement sur l'aile.
# ae13 | 02 | Across a normal shock wave, in the direction of flow:
+ static pressure and temperature increase, and velocity becomes subsonic
~ static pressure decreases and velocity increases | C'est ce que fait une onde de détente.
~ total pressure increases | La pression totale diminue toujours à travers un choc, car il y a des pertes.
~ static temperature decreases | L'air est comprimé brutalement, donc il s'échauffe.
e Densité en hausse, pression totale en baisse, température totale inchangée.
? Un choc comprime l'air sur une épaisseur minuscule. L'énergie cinétique se transforme en chaleur et en pression, avec une perte irréversible. C'est l'origine de la traînée d'onde.
! Choc droit : statiques en hausse, Mach derrière inférieur à 1. Détente : l'inverse.
v b | Which quantity decreases across a shock wave?
+ total pressure
~ static pressure | Elle augmente, et c'est elle qui peut décoller la couche limite.
~ density | L'air est comprimé, donc plus dense.
~ static temperature | La compression échauffe l'air.
# ae14 | 02 | At the aerodynamic ceiling ("coffin corner"):
+ the low speed buffet and the high speed buffet occur at the same speed
~ the engines can no longer produce any thrust | La poussée limite le plafond propulsif, qui est une autre notion.
~ VMO equals MMO | C'est l'altitude de conjonction, bien plus basse.
~ the ISA temperature becomes constant | C'est la tropopause.
e Plus de marge pour ralentir, accélérer ou virer.
? En montant, la vitesse de décrochage en TAS augmente et la vitesse du son diminue. La marge entre tremblement basse vitesse et tremblement haute vitesse se réduit jusqu'à disparaître.
? On garde une marge de 1,3 g : un virage de 40° environ, ou une rafale, doit rester possible sans tremblement.
! La marge se réduit avec la masse, l'altitude, l'inclinaison et la turbulence.
v b | At high altitude, to increase the margin to both low speed and high speed buffet, the crew should:
+ descend
~ climb | La marge se réduit encore avec l'altitude.
~ increase the bank angle | Le facteur de charge fait remonter le tremblement basse vitesse.
~ accelerate towards MMO | On gagne d'un côté ce qu'on perd de l'autre.
# ae15 | 04 | An aircraft has static longitudinal stability when, after a gust increases its angle of attack, it:
+ produces a nose-down pitching moment
~ stays at the new angle of attack | C'est la stabilité neutre.
~ produces a further nose-up moment | C'est l'instabilité statique.
~ returns after a series of growing oscillations | La tendance initiale existe bien, mais ce comportement décrit une instabilité dynamique.
e Le CG doit être devant le point neutre.
? L'augmentation de portance de l'avion entier s'applique au point neutre. Placé derrière le CG, il crée un moment qui abaisse le nez et ramène l'incidence.
- Statique : tendance initiale. Dynamique : évolution dans le temps, amortie ou non. Une stabilité dynamique exige d'abord la stabilité statique.
! L'empennage augmente la stabilité parce qu'il a un grand bras de levier derrière le CG.
v b | Moving the CG forward, within limits, makes the aircraft:
+ more stable and less manoeuvrable in pitch
~ less stable and more manoeuvrable in pitch | C'est l'effet d'un CG arrière.
~ more stable and more manoeuvrable in pitch | Stabilité et maniabilité s'opposent.
~ laterally unstable | La position longitudinale du CG n'agit presque pas sur le roulis.
# ae16 | 04 | Dutch roll is more likely on an aircraft with:
+ strong lateral stability and weak directional stability
~ weak lateral stability and strong directional stability | Cette combinaison favorise l'instabilité spirale.
~ weak lateral and weak directional stability | Sans rappel, il n'y a pas d'oscillation couplée nette.
~ a long, straight, low wing | La flèche, qui augmente l'effet dièdre, est le facteur typique.
e Oscillation couplée en lacet et en roulis, amortie par le yaw damper.
? Un dérapage crée un fort roulis de rappel, à cause de la flèche et du dièdre. La dérive ramène le nez trop lentement et le dépasse : l'avion oscille. En altitude, l'amortissement aérodynamique diminue.
! Tendance au roulis hollandais : dièdre et flèche forts, dérive faible. Tendance spirale : l'inverse.
v b | The yaw damper mainly protects against:
+ Dutch roll
~ Mach tuck | Le Mach trim s'en charge.
~ phugoid oscillation | Elle est longitudinale et lente, le pilote la corrige sans peine.
~ aileron reversal | Elle se traite par des ailerons intérieurs et des spoilers à haute vitesse.
# ae17 | 04 | An increase in lateral stability is given by:
+ sweepback, dihedral and a high wing
~ anhedral and a low wing | Les deux la réduisent. On les emploie pour atténuer une stabilité excessive.
~ forward sweep | La flèche inversée agit en sens contraire.
~ a CG close to the forward limit | C'est la stabilité longitudinale qui augmente.
e L'aile basse au vent doit recevoir plus de portance que l'autre.
? Après une inclinaison, l'avion glisse vers l'aile basse. Avec du dièdre, cette aile voit une incidence plus forte. Avec de la flèche, elle présente un bord d'attaque plus perpendiculaire au vent, donc porte plus. Le roulis de rappel relève l'aile.
! Un avion à aile haute et en flèche a souvent un dièdre négatif pour éviter un excès.
v b | A transport aircraft with a high, swept wing is often built with anhedral in order to:
+ reduce excessive lateral stability
~ increase the lift coefficient | L'angle de l'aile vue de face ne sert pas à cela.
~ improve directional stability | La dérive s'en charge.
~ increase the critical Mach number | C'est le rôle de la flèche.
# ae18 | 05 | Adverse yaw when rolling into a turn is caused mainly by:
+ the higher drag of the wing with the down-going aileron
~ the higher drag of the wing with the up-going aileron | Son aileron levé réduit la portance et la traînée induite de l'aile qui descend.
~ the propeller slipstream on the fin | Il crée un lacet dépendant de la puissance, pas du braquage des ailerons.
~ a rudder deflection in the wrong direction | Le palonnier corrige le lacet inverse, il ne le crée pas.
e L'aile qui monte porte plus, donc traîne plus, et tire le nez à l'opposé du virage.
? L'aileron abaissé augmente la cambrure et la traînée induite. De plus, l'aile qui monte voit son vecteur portance basculer vers l'arrière. Les deux effets tirent le nez vers l'extérieur.
- Remèdes : ailerons différentiels, ailerons Frise, spoilers du côté de l'aile basse, couplage avec la direction.
! Le lacet inverse est maximal à basse vitesse et forte incidence. Accompagne au palonnier.
v b | Differential ailerons reduce adverse yaw because:
+ the up-going aileron moves through a larger angle than the down-going one
~ the down-going aileron moves through a larger angle | Cela augmenterait la traînée du mauvais côté.
~ both ailerons move up together | C'est le principe des ailerons utilisés pour réduire la portance.
~ only the outboard ailerons are used | Ce choix concerne les efforts sur l'aile à haute vitesse.
# ae19 | 05 | At high speed, large transport aircraft often lock the outboard ailerons in order to:
+ avoid wing twist that would reduce or reverse the roll response
~ reduce the stall speed | Les ailerons verrouillés au neutre ne changent presque pas le CL maximal.
~ increase the stick force | Les efforts sont artificiels sur ces avions.
~ prevent Dutch roll | L'amortisseur de lacet s'en charge.
e Les ailerons intérieurs et les spoilers suffisent à haute vitesse.
? À grande vitesse, l'aileron baissé pousse le bord de fuite vers le haut et tord l'aile à piquer. L'incidence diminue et la portance attendue disparaît. Au-delà d'une certaine vitesse, le roulis s'inverse.
! Torsion maximale près de l'extrémité, où l'aile est la plus souple.
v b | "Aileron reversal" means that:
+ the wing twists so much that the aircraft rolls opposite to the control input
~ the pilot applies the controls in the wrong direction | Le phénomène vient de la structure, pas du pilote.
~ the hydraulic actuators are connected backwards | C'est une erreur de maintenance, sans rapport avec ce terme.
~ the ailerons move up together on landing | C'est un mode de réduction de portance.
# ae20 | 05 | A balance tab moves:
+ in the opposite direction to the control surface, reducing the stick force
~ in the same direction as the control surface, reducing the stick force | Un tab qui suit la gouverne augmente l'effort : c'est un anti-balance tab.
~ in the opposite direction, increasing the stick force | Le mouvement opposé aide la gouverne à se braquer, donc l'effort diminue.
~ only when the trim wheel is turned | C'est le tab de compensation.
e Il crée une force au bord de fuite qui aide à déplacer la gouverne.
? Le tab agit loin de la charnière, donc une petite force donne un grand moment. En contrepartie, il réduit légèrement l'efficacité de la gouverne.
- Servo tab : le pilote ne braque que le tab, qui entraîne la gouverne. Spring tab : l'aide grandit avec l'effort, donc avec la vitesse.
! Même sens : effort plus grand. Sens contraire : effort plus petit.
v b | An anti-balance tab is fitted to:
+ increase the control force and prevent over-control
~ decrease the control force | C'est le balance tab, qui bouge en sens contraire.
~ prevent flutter by mass balance | On équilibre alors la gouverne avec une masse devant la charnière.
~ replace the main control surface | Le servo tab entraîne la gouverne, sans la remplacer.
# ae21 | 06 | Flying below the manoeuvring speed VA, a full nose-up elevator input will:
+ stall the wing before the limit load factor is exceeded
~ exceed the ultimate load factor | Sous VA, l'aile ne peut pas produire assez de portance pour cela.
~ have no effect on the load factor | Le facteur de charge augmente jusqu'au décrochage.
~ cause aileron reversal | Ce phénomène dépend de la torsion de l'aile à haute vitesse.
e VA = VS1 × √n, avec n le facteur de charge limite.
= Au décrochage, n = ([[V|VS1]])². Avec n = 2,5 : V = 1,58 × VS1. Avec n = 3,8, catégorie normale : V = 1,95 × VS1.
? VA ne protège que pour un seul braquage, sur un seul axe. L'accident de l'A300 d'American Airlines, en 2001, a montré que des inversions rapides de palonnier peuvent rompre la dérive sous VA.
! VA diminue quand la masse diminue : un avion léger atteint plus vite sa limite de charge.
v b | When the aircraft mass decreases, its manoeuvring speed VA:
+ decreases
~ increases | Un avion léger prend plus de g pour la même portance, donc sa limite arrive plus tôt.
~ stays the same | VS1 change avec la masse, et VA lui est proportionnelle.
~ becomes equal to VNO | VNO dépend de la résistance aux rafales et reste fixe.
# ae22 | 06 | A sharp vertical gust gives a higher load factor when the aircraft has:
+ a low wing loading and a high speed
~ a high wing loading and a low speed | Les deux réduisent l'effet de la rafale.
~ a highly swept wing | La flèche réduit la pente de la courbe de portance, donc la réponse à la rafale.
~ a low aspect ratio | La pente de portance est plus faible, donc la réponse aussi.
e Δ n augmente avec la vitesse de rafale, l'EAS et la pente de portance, et diminue avec la charge alaire.
= Δ n = [[ρ × V × U × a × S|2 × W]], avec U la vitesse de rafale et a la pente de la courbe de portance.
? La rafale change l'incidence d'environ [[U|V]]. Un avion lourd par m² réagit moins, comme un camion sur une route bosselée.
! En turbulence, réduis à la vitesse de pénétration : assez lente pour la structure, assez rapide pour éviter le décrochage.
v b | On entering severe turbulence, the correct speed is a compromise between:
+ structural load and stall margin
~ fuel burn and time | Ce compromis concerne le cost index.
~ engine temperature and oil pressure | Ces paramètres n'imposent pas la vitesse de pénétration.
~ VX and VY | Ces vitesses servent à la montée.
# ae23 | 07 | As the airspeed of an aircraft with a fixed pitch propeller increases at constant RPM, the blade angle of attack:
+ decreases
~ increases | L'incidence augmente au contraire quand l'avion ralentit.
~ remains constant | Seul un pas variable permet de la garder presque constante.
~ becomes equal to the blade angle | Ce n'est le cas qu'à l'arrêt, sans vitesse d'avancement.
e Incidence de la pale = calage moins angle d'avance.
? Le vent relatif de la pale combine rotation et avancement. Plus l'avion va vite, plus ce vent vient de face, et plus l'incidence de la pale diminue. Le rendement n'est bon que pour une vitesse : petit pas pour décoller, grand pas pour croiser.
= Rendement = [[traction × TAS|puissance sur l'arbre]].
! Pale vrillée : la vitesse de rotation augmente vers le bout, donc le calage doit y diminuer.
v b | A constant speed propeller governor reacts to an increase in airspeed by:
+ increasing the blade angle to hold the RPM
~ decreasing the blade angle to hold the RPM | Le régime monterait encore, car la pale opposerait moins de couple.
~ opening the throttle | Le régulateur n'agit que sur le pas.
~ feathering the propeller | La mise en drapeau sert en cas de panne.
# ae24 | 07 | A windmilling propeller, compared with a feathered one, gives:
+ much more drag
~ less drag, as it turns freely | Elle prend de l'énergie à l'écoulement pour faire tourner le moteur : c'est du freinage.
~ the same drag | La pale en drapeau s'aligne sur le vent et n'offre presque pas de résistance.
~ some thrust | Son incidence est négative : la force est dirigée vers l'arrière.
e D'où la mise en drapeau après une panne.
? En moulinet, l'air frappe l'autre face de la pale et la fait tourner. Le couple nécessaire pour entraîner le moteur mort devient de la traînée, avec un fort lacet sur un bimoteur.
! Drapeau : pale à environ 90°, moteur arrêté, traînée minimale.
v b | After an engine failure on a light twin, feathering the propeller will:
+ reduce drag and lower VMCA
~ increase drag and raise VMCA | C'est l'effet d'une hélice laissée en moulinet.
~ restart the engine | Il faut au contraire remettre l'hélice en rotation pour cela.
~ increase the asymmetric thrust | La poussée du moteur vivant ne change pas, et la traînée dissymétrique baisse.
# ae25 | 08 | In a steady climb, the lift is:
+ slightly less than the weight
~ greater than the weight | L'excédent de poussée fait monter l'avion, pas un excédent de portance.
~ equal to the weight plus the drag | Ces forces n'agissent pas sur le même axe.
~ equal to the thrust | La poussée équilibre la traînée et une partie du poids.
e L = W × cos γ, et T = D + W × sin γ.
= Sur l'axe perpendiculaire à la trajectoire : L = W cos γ. Sur la trajectoire : T − D = W sin γ. À 5° de pente, cos γ = 0,996.
? La poussée porte une partie du poids. À la verticale, la portance serait nulle.
! Montée ou descente stabilisée : portance inférieure au poids. Le facteur de charge est inférieur à 1.
v b | The climb angle of an aircraft in a steady climb depends on:
+ the excess of thrust over drag, divided by the weight
~ the excess of lift over weight | En montée stabilisée, il n'y a aucun excédent de portance.
~ the TAS only | La vitesse seule ne donne pas d'énergie en plus.
~ the wing loading only | Elle agit sur la vitesse de vol, pas directement sur la pente.
# ae26 | 08 | Two aircraft of different types turn at the same TAS and the same bank angle in level flight. Their turn radius is:
+ the same
~ larger for the heavier aircraft | La masse s'élimine : portance et inertie augmentent toutes deux avec elle.
~ smaller for the aircraft with the larger wing | La surface alaire change l'incidence, pas le rayon.
~ larger for the aircraft with the lower stall speed | La vitesse de décrochage change la marge, pas la géométrie du virage.
e Rayon = [[V²|g × tan φ]], sans masse.
= La composante horizontale L sin φ fournit la force centripète [[m × V²|R]], et L cos φ = m × g. En divisant : tan φ = [[V²|g × R]].
? Plus vite à inclinaison égale : rayon plus grand comme V², et taux de virage plus faible comme [[1|V]].
! Rayon et taux dépendent seulement de la TAS et de l'inclinaison.
v b | At constant bank angle, if the TAS doubles, the turn radius:
+ is multiplied by 4 and the rate of turn is halved
~ doubles and the rate of turn is halved | Le rayon suit le carré de la vitesse.
~ is multiplied by 4 and the rate of turn doubles | Sur un cercle plus grand, il faut plus de temps malgré la vitesse.
~ stays the same | Il faudrait augmenter l'inclinaison pour cela.
# ae27 | 01 | Extending trailing edge flaps usually:
+ increases CLmax and decreases the critical angle of attack
~ increases CLmax and the critical angle of attack | C'est l'effet des becs de bord d'attaque.
~ decreases CLmax and the drag | Les volets augmentent la portance maximale et la traînée.
~ increases the drag only | Les premiers crans donnent surtout de la portance, les derniers surtout de la traînée.
e Volets : cambrure en plus. Becs : énergie rendue à la couche limite.
? Les volets augmentent la cambrure, donc la portance à toute incidence. Le bord d'attaque reçoit un vent plus montant, et le décrochage arrive à une incidence un peu plus faible.
? Les becs laissent passer de l'air rapide vers l'extrados : la couche limite tient plus longtemps, l'incidence maximale augmente.
! Volets : la courbe de portance monte. Becs : elle se prolonge.
v b | The device that delays the stall to a higher angle of attack is the:
+ slat
~ plain flap | Il abaisse un peu l'incidence de décrochage.
~ spoiler | Il détruit la portance.
~ trim tab | Il règle l'effort au manche.
v c | When the flaps are retracted at constant angle of attack in level flight, the aircraft will:
+ sink, because lift decreases
~ climb, because drag decreases | La perte de portance domine tout de suite.
~ stall, because the critical angle decreases | L'incidence critique augmente légèrement quand les volets rentrent.
~ keep its height without any correction | Il faut augmenter l'incidence, et accélérer.
# ae28 | 01 | Compared with a laminar boundary layer, a turbulent boundary layer:
+ has more skin friction but separates later
~ has less skin friction and separates later | Le mélange augmente le frottement à la paroi.
~ has less skin friction but separates earlier | C'est la description d'une couche laminaire.
~ has more skin friction and separates earlier | Son énergie près de la paroi retarde au contraire le décollement.
e Les générateurs de tourbillons exploitent cette propriété.
? Dans une couche turbulente, des tourbillons ramènent de l'air rapide vers la paroi. Le gradient de vitesse y est plus fort, donc le frottement aussi, mais l'air résiste mieux à la hausse de pression vers l'arrière.
! Laminaire : peu de frottement, fragile. Turbulente : plus de frottement, robuste.
v b | Vortex generators on a wing are used to:
+ energise the boundary layer and delay separation
~ keep the boundary layer laminar | Ils la rendent turbulente.
~ reduce skin friction | Ils l'augmentent un peu, en échange d'un écoulement qui reste attaché.
~ increase induced drag | Leurs tourbillons sont minuscules et n'ont pas ce but.
# gae1
? La corde sert de référence pour l'incidence et pour les pourcentages de position. La ligne moyenne montre la cambrure : si elle est au-dessus de la corde, le profil porte déjà à incidence nulle.
- Épaisseur relative : épaisseur maximale divisée par la corde. Un profil mince repousse Mcrit, un profil épais donne plus de volume et un décrochage plus doux.
! Corde = droite. Ligne moyenne = courbe.
# gae2
? Les volets de bord de fuite déplacent toute la courbe vers le haut. Les becs la prolongent vers les fortes incidences. Le givre la coupe plus tôt : même pente au début, mais décrochage prématuré.
! Le vibreur de manche est réglé pour une aile propre. Avec du givre, le décrochage peut arriver avant l'alarme.
# gae3
= La limite de décrochage est une parabole : n = ([[V|VS1]])². Elle coupe la limite de structure à VA.
? À gauche de la courbe, l'aile décroche avant de charger la structure. À droite de VA, le pilote peut casser l'avion avant de décrocher.
- Limites usuelles : +2,5 et −1 pour un avion de transport, +3,8 et −1,52 en catégorie normale, +4,4 en utilitaire. La charge extrême vaut 1,5 fois la charge limite.
! VS1 à 1 g, VA au coin, VD à droite.
# gae4
? L'air accélère sur la bosse de l'extrados et dépasse Mach 1. Il doit ensuite ralentir : il le fait d'un coup, dans une onde de choc. La hausse de pression freine la couche limite, qui peut décoller et faire vibrer l'avion.
! Quand le Mach augmente, le choc recule et se renforce. Tremblement, traînée et moment à piquer suivent.
# gae5
= En palier, L × cos φ = W, donc n = [[1|cos φ]]. À l'incidence maximale, la portance suit V², donc la vitesse de décrochage suit √n.
? L'incidence critique ne change pas. C'est la portance demandée qui augmente.
! 30° : +7 %. 45° : +19 %. 60° : +41 %.
# gae6
@ virage
= tan φ = [[V²|g × R]], donc R = [[V²|g × tan φ]]. V en m/s et g = 9,81 m/s² donnent un rayon en mètres.
? La masse n'intervient pas. Le vent non plus dans la masse d'air, mais il déforme la trajectoire au sol.
! Vitesse 10 % plus forte : rayon 21 % plus grand.
# gae7
= L = [[ρ × V² × S × CL|2]]. Si ρ, S et CL sont constants, le rapport des portances est le carré du rapport des vitesses.
? C'est pourquoi une erreur de 10 kt sur VREF fait flotter l'avion : il porte trop à la même incidence.
! Vitesse × 1,1 : portance × 1,21. Vitesse × 2 : portance × 4.
# gae8
= En plané, tan γ = [[D|L]]. La distance parcourue par unité de hauteur est donc égale à la finesse.
? La masse ne change pas la finesse maximale. Un avion plus lourd doit voler plus vite pour l'obtenir, et arrive au même point plus tôt.
! Finesse 12 : environ 2 NM pour 1 000 ft. Vent de face : accélère un peu.
# gae9
@ virage
= L × cos φ = W, donc n = [[1|cos φ]].
? À 60°, il faut deux fois plus de portance, donc quatre fois plus de traînée induite à la même vitesse. Sans puissance, la vitesse chute.
! 30° : 1,15. 45° : 1,41. 60° : 2.
`);
