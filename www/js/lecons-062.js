ATPL.lesson(String.raw`
# r01
@ horizon
? En VHF, l'ionosphère ne renvoie pas l'onde et l'onde de sol s'éteint en quelques NM. Il reste l'onde directe, arrêtée par la courbure de la Terre. La basse atmosphère courbe légèrement le trajet vers le bas, ce qui porte un peu plus loin que l'horizon optique.
= Pythagore avec le rayon terrestre R : d = √(2 × R × h). La réfraction normale revient à prendre [[4|3]] × R. Avec h en ft et d en NM : d = 1,23 × √h.
x La réfraction ionosphérique limite et permet la HF, pas la VHF.
x L'onde de sol domine en LF et MF.
x Les parasites atmosphériques diminuent avec la fréquence : la VHF y est peu sensible.
! Une inversion peut guider l'onde très loin (ducting) : tu entends alors une station lointaine sur la même fréquence.
# r02
? Une onde plus haute en fréquence est moins courbée par les électrons libres. Elle pénètre plus profondément et ne revient que si elle arrive sous un angle rasant, donc loin.
= Loi de la sécante : f max utilisable = [[fc|cos(i)]].
- fc : fréquence critique, la plus haute renvoyée à incidence verticale
- i : angle d'incidence sur la couche, plus grand pour les trajets longs
x Elle diminue si l'on baisse la fréquence ou si l'ionisation augmente.
x Inchangée seulement à fréquence et ionisation constantes.
x Elle ne s'annule que si f reste sous fc : l'onde revient alors même à la verticale.
! Fréquence optimale : environ 85 % de la MUF. Trop haute, tu es dans la zone de silence ; trop basse, la couche D absorbe.
# r03
? Sans soleil, les électrons se recombinent. La couche F restante est moins dense et ne renvoie plus les hautes fréquences de jour. En parallèle, la couche D disparaît, donc les basses fréquences ne sont plus absorbées.
= L'absorption dans la couche D varie à peu près comme [[1|f²]] : c'est ce qui interdit les basses fréquences de jour.
x Plus haute, l'onde traverserait la couche F affaiblie.
x La puissance ne change pas la réfraction.
x La VHF est limitée à la portée optique, inutilisable en océanique.
! Exemple : 11 MHz de jour, environ 5 à 6 MHz de nuit. Les fréquences HF océaniques sont organisées en familles pour cela.
# r04
? L'onde de sol induit des courants dans la surface et y perd de l'énergie. La perte augmente avec la fréquence et la résistivité. L'eau salée conduit environ mille fois mieux que le sable sec.
? La basse fréquence se diffracte aussi mieux autour de la courbure terrestre.
x Le désert est un très mauvais conducteur.
x En HF, l'onde de sol dépasse rarement 100 NM, même sur mer.
x HF et terre cumulent les deux inconvénients.
! Formule de portée NDB souvent demandée : 3 × √P sur mer, 2 × √P sur terre, en NM avec P en watts. Pour doubler la portée, il faut quatre fois la puissance.
# r05
? De jour, la couche D absorbe les MF : seule l'onde de sol arrive. La nuit, une onde d'espace arrive aussi et induit une tension dans les branches horizontales du cadre. L'indication oscille. Au crépuscule, les couches bougent vite, donc la phase varie sans cesse.
x À midi, l'absorption par la couche D est maximale.
x L'été à midi, même raisonnement ; le risque vient alors des orages.
x La mer améliore l'onde de sol, sauf près de la côte.
! Reste dans la portée protégée, préfère un NDB puissant et de basse fréquence, prends la moyenne de l'aiguille et recoupe. L'effet de nuit est notable au-delà d'environ 60 à 70 NM sur terre et 100 NM sur mer.
# r06
@ cote
? L'onde est plus rapide sur mer que sur terre. En passant obliquement, le front d'onde pivote et se rapproche de la ligne de côte. Le relèvement paraît décalé et la position tracée est trop proche de la côte.
= Analogie avec Snell : [[sin(i1)|sin(i2)]] = [[V1|V2]]. À 90° de la côte, les angles d'incidence sont nuls : aucune déviation.
- i : angle mesuré par rapport à la perpendiculaire à la côte
x Balise dans les terres et faible angle : les deux facteurs les plus défavorables.
x Avion bas et relèvement rasant : erreur maximale.
x L'altitude réduit l'effet, elle ne l'augmente pas ; l'éloignement de la balise l'augmente.
! Trois parades : balise côtière, traversée proche de 90°, altitude plus élevée. Les relèvements à moins de 30° de la côte sont suspects.
# r07
? Un éclair rayonne sur un large spectre, maximal en dessous de quelques centaines de kHz. Le récepteur ADF, accordé entre 190 et 1 750 kHz, capte ce signal plus fort que le NDB et l'aiguille s'oriente vers lui.
x Elle cherche la direction de réception maximale interprétée, donc vers la cellule.
x La position de garage à 090° relatif existe sur certains appareils, sur perte de signal ou en ANT.
x Une rotation continue signale la recherche d'un signal absent.
! L'ADF n'a pas de drapeau : l'identification audible est ton seul contrôle d'intégrité.
# r08
? Le VOR émet une référence 30 Hz identique dans toutes les directions et un signal 30 Hz variable dont la phase dépend de l'azimut. À l'azimut 090°, l'écart est de 90°.
= Radial = phase de référence − phase variable. VOR classique : référence en FM sur une sous-porteuse à 9 960 Hz, variable en AM. VOR Doppler : l'inverse, avec une rotation en sens contraire, d'où un récepteur identique.
x Il n'y a qu'une seule porteuse principale.
x La comparaison de lobes décrit l'ILS et l'ancien radiophare.
x Le temps entre impulsions concerne DME et radar.
! Le nord du radial est celui de la station, calé sur le nord magnétique local, avec un décalage si la déclinaison a changé depuis le réglage. Précision globale : ±5°.
# r09
? L'instrument compare le radial reçu et le radial choisi. Aucune information de cap n'entre dans le calcul. En changeant de cap, seule la position future changera.
x C'est le comportement d'un RBI, qui mesure un gisement.
x Le sens de lecture est inversé si le cap diffère de plus de 90° de l'OBS, mais l'aiguille ne bouge pas.
x La pleine échelle dépend de la position : 10° d'écart.
! Un HSI ajoute la rose de cap : l'image reste correcte et la lecture inversée disparaît si la bonne route est sélectionnée.
# r10
? Les réflexions perturbent surtout un signal modulé en amplitude. Le DVOR place l'azimut dans la modulation de fréquence, créée par effet Doppler, plus résistante. Son diamètre de 13,4 m moyenne aussi les réflexions.
= Excursion de fréquence : [[π × D × 30|λ]] = [[π × 13,4 × 30|2,65]] = 477 Hz, proche des 480 Hz du VOR classique.
- D : diamètre du cercle d'antennes ; λ : longueur d'onde à 113 MHz
x La puissance et la hauteur limitent la portée comme pour un VOR classique.
x La VHF reste à portée optique.
x Le récepteur est le même.
! Erreur de site : environ 1° au lieu de 3° ou plus. Il ne corrige ni le cône de confusion ni les erreurs du récepteur.
# r11
? L'échelle VOR est de ±10°, soit 2° par point sur cinq points. À 60 NM, pleine échelle représente 10 NM ; à 6 NM, 1 NM. La sensibilité en distance augmente donc à l'approche.
= Écart en NM ≈ [[angle × distance|60]].
x ±2,5° correspond au localizer.
x ±5 NM est une échelle linéaire de croisière en RNAV ou GNSS.
x ±1 NM est l'échelle terminale en GNSS.
! VOR et ILS sont angulaires, RNAV est linéaire, sauf LPV qui imite l'ILS. Tolérance de suivi en approche VOR : demi-échelle, soit 5°.
# r12
? Entre 108 et 112 MHz, la bande est partagée : première décimale paire pour les VOR terminaux, impaire pour les localizers. Au-dessus de 112 MHz, tout est VOR.
x 190 à 1 750 kHz : NDB.
x 329 à 335 MHz : glide, en UHF, apparié automatiquement au localizer.
x 960 à 1 215 MHz : DME, transpondeur et une partie du GNSS (L5).
! 110,30 est un ILS ; 110,20 est un VOR. Le DME est accordé par la fréquence VHF associée.
# r13
@ echo
? L'avion envoie des paires d'impulsions. La station attend 50 µs puis répond à une fréquence décalée de 63 MHz. L'avion chronomètre et retire le retard.
= Distance en NM = [[t − 50|12,36]], avec t en µs. 12,36 µs est le temps d'aller et retour pour 1 NM : [[2 × 1 852|3 × 10⁸]] s.
x La phase est utilisée par le VOR.
x Le décalage de fréquence est la méthode Doppler.
x La force du signal est bien trop variable pour mesurer une distance.
! Les 50 µs laissent le temps à l'avion de finir d'émettre et évitent les erreurs à très courte distance. Précision des DME récents : environ 0,2 NM.
# r14
? Toutes les réponses d'une station partagent la même fréquence. Chaque interrogateur espace ses paires au hasard. Le récepteur ouvre une fenêtre après chacune : seules ses propres réponses y retombent avec un délai constant.
= En recherche, jusqu'à environ 150 paires par seconde. Une fois accroché, 25 à 30, pour ne pas saturer la station.
x La fréquence dépend du canal de la station, pas de l'avion.
x L'adresse Mode S n'a aucun rôle ici.
x Toutes les réponses ont la même polarisation verticale.
! Perte brève du signal : l'appareil garde la distance en mémoire environ 10 s avant de reprendre la recherche.
# r15
@ dme
? La vitesse affichée est la variation de distance oblique. Seule la composante du déplacement dirigée vers la station est mesurée.
= V lue = GS × cos(θ) × cos(α).
- θ : angle entre la route et la direction de la station
- α : angle de site, faible quand on est loin
? À FL360 (6 NM) et 6 NM au sol, α = 45° : la lecture tombe à 71 % de la vitesse sol.
x Sur un arc, la distance est constante : lecture proche de zéro.
x À la verticale, la distance oblique ne varie presque plus.
x À 90° du radial, cos(θ) = 0.
! Critère courant : distance en NM supérieure à la hauteur en milliers de ft, route directe vers ou depuis la station.
# r16
? La station peut émettre environ 2 700 paires par seconde, soit une centaine d'avions. Au-delà, elle baisse le gain de son récepteur : les interrogations faibles passent sous le seuil.
x Les plus proches sont reçus le plus fort et gardent la distance.
x L'altitude compte seulement si elle affaiblit le signal.
x Le Mode S utilise un autre équipement.
! C'est la réception qui est rationnée, pas une liste de priorité. En approche, tu es proche, donc prioritaire de fait.
# r17
? Deux lobes se recouvrent sur l'axe : 90 Hz domine à gauche, 150 Hz à droite. Sur l'axe, les profondeurs de modulation sont égales et la différence, ou DDM, est nulle.
= Déviation proportionnelle à la DDM = [[M90 − M150|100]], en pourcentage de modulation. Pleine échelle localizer à 0,155 ; glide à 0,175.
x 150 Hz domine à droite de l'axe et sous le plan.
x 1 020 Hz est la tonalité d'identification Morse.
x 400 Hz est la tonalité de l'ancien outer marker.
! Moyen de contrôle : 90 au-dessus et à gauche, 150 en dessous et à droite. L'avion à gauche reçoit l'ordre « fly right ».
# r18
? Le faisceau est puissant près de l'axe et plus faible sur les côtés. Au-delà, l'indication peut être fausse, avec de faux axes possibles.
? Couverture verticale : à partir de 2 000 ft au-dessus du seuil, ou 1 000 ft au-dessus du point le plus élevé de la zone d'approche. Des valeurs réduites, 18 et 10 NM, sont permises si le relief l'impose.
x 17 NM est la portée entre 10 et 35°.
x 10 NM est la couverture du glide, ±8°.
x 40 NM dépasse la couverture protégée.
! Un signal reçu à 35 NM n'est pas garanti : pas d'armement APP hors couverture sans données de recoupement.
# r19
? L'antenne glide utilise la réflexion sur le sol. Les interférences créent des lobes à des multiples de l'angle nominal, tous au-dessus de lui.
= Pour 3° : faux plans vers 6°, 9° et 12°. Selon le Dutch Safety Board, le sens est parfois inversé à 6° et toujours à 9°. À 9° et 140 kt, la descente dépasserait 2 200 ft/min.
x En dessous, le signal 150 Hz ordonne de monter, sans plan parasite.
x Le back course concerne le localizer.
x Ils existent sur toute la portée.
! Contrôle hauteur et distance : 3° donne environ 320 ft par NM. Un avion capturant par au-dessus peut cabrer brutalement sur un faux plan inversé.
# r20
? Une grande surface métallique renvoie le signal avec un retard. La combinaison modifie la DDM, donc courbe l'axe reçu.
? Zone critique : aucun véhicule ni avion pendant toute opération ILS. Zone sensible : plus vaste, protégée surtout en LVP. L'avion qui décolle devant l'antenne peut aussi perturber l'axe.
x La puissance, quelques dizaines de watts, impose peu de contraintes pour cette raison.
x La saturation DME dépend du nombre d'interrogations.
x Les fréquences VOR et localizer sont séparées.
! Entraînement CAT II ou III par beau temps : les zones ne sont pas forcément protégées. Préviens l'ATC et reste prêt à débrayer.
# r21
@ echo
? Un écho qui arrive après l'impulsion suivante serait attribué à la mauvaise impulsion et affiché beaucoup trop près.
= Période = [[1|PRF]]. Trajet aller et retour : 2 × R = c × [[1|PRF]], donc R = [[c|2 × PRF]].
- c : 162 000 NM/s ou 3 × 10⁸ m/s
- PRF : nombre d'impulsions par seconde
x La longueur d'impulsion τ fixe la portée minimale, [[c × τ|2]].
x La largeur de faisceau fixe la résolution en azimut.
x Le sens de rotation n'a aucun effet.
! Portée longue : PRF basse. Mesure de vitesse Doppler : PRF haute. Les radars modernes alternent les PRF pour lever l'ambiguïté.
# r22
? Deux avions à même distance sont séparés si leur écart dépasse la largeur du faisceau. Un écho s'étale donc en azimut de cette largeur.
= Largeur en degrés ≈ [[70 × λ|D]]. Largeur en NM à la distance d ≈ [[largeur en degrés × d|60]]. Exemple : λ = 10 cm, D = 5 m donne 1,4°, soit 1,4 NM à 60 NM.
- λ : longueur d'onde ; D : largeur de l'antenne
x Une impulsion plus longue dégrade la résolution en distance.
x La puissance augmente la portée, comme la racine quatrième : 16 fois plus pour doubler.
x Une fréquence plus basse élargit le faisceau.
! Azimut : faisceau. Distance : longueur d'impulsion. Portée maximale : PRF et puissance.
# r23
? Le radar secondaire reçoit une réponse émise activement par l'avion. L'énergie ne parcourt qu'un trajet simple à chaque fois, donc une faible puissance suffit. Avec deux fréquences, le radar n'entend pas ses propres échos au sol.
x Les fréquences sont inversées : 1 090 est la réponse, aussi utilisée par l'ADS-B.
x Une fréquence commune réintroduirait les échos parasites.
x Ce sont les limites de la bande DME.
! Défauts résiduels : garbling (réponses qui se chevauchent quand deux avions sont à moins de 1,7 NM en distance), fruiting (réponses à une autre station). Le Mode S les réduit par l'adressage sélectif.
# r24
? Une goutte petite devant la longueur d'onde renvoie une puissance proportionnelle à la puissance six de son diamètre. L'eau réfléchit environ cinq fois plus que la glace sèche.
= Régime de Rayleigh : Z = Σ D⁶, σ ∝ [[D⁶|λ⁴]].
- D : diamètre de la goutte ; λ : 3,2 cm en bande X
- doubler D multiplie l'écho par 64
x Les gouttelettes de brouillard, 10 à 20 µm, sont invisibles.
x L'air clair n'a rien à réfléchir.
x Cendres et cristaux renvoient très peu.
! La partie haute d'un Cb, gelée, est sous-estimée : règle l'antenne vers la zone autour de 0 °C, la plus réfléchissante. Grêle humide : écho le plus fort.
# r25
? La bande X est absorbée par la pluie forte à l'aller et au retour. Au-delà d'une cellule intense, il ne reste plus d'énergie à renvoyer : l'écran est noir, pas le ciel.
? Indice : l'écho de sol disparaît aussi derrière la cellule. Contrôle en abaissant l'antenne : une zone dégagée montre le sol.
x Une absence d'écho n'est jamais une preuve de ciel clair.
x Le sol apparaît comme un écho, pas comme un trou.
x Le gain réduit l'image entière, pas un secteur derrière une cellule.
! Formes à éviter : crochet, doigt, bord dentelé, croissant ouvert vers l'arrière. Contourne d'au moins 20 NM, du côté au vent.
# r26
? L'adresse de 24 bits, unique et attribuée à la cellule, permet d'interroger un avion précis. Le TCAS s'en sert aussi pour coordonner les RA.
= 2²⁴ = 16 777 216 adresses, contre 8⁴ = 4 096 codes en Mode A.
x Mode A : identité par code affecté, répondue par tous.
x Mode C : altitude pression, sans adressage.
x A et C ensemble donnent identité et altitude, mais toujours sans sélection.
! Mode S élémentaire : identification du vol, altitude, statut. Mode S enrichi : cap, vitesse, taux de montée, altitude sélectionnée. L'indicatif du plan de vol doit être saisi exactement.
# r27
? Chaque satellite donne une sphère de position. Mais l'horloge du récepteur est décalée d'une valeur inconnue, identique pour toutes les mesures : 1 µs d'erreur vaut 300 m.
= Pseudo-distance = √((x − xs)² + (y − ys)² + (z − zs)²) + c × b.
- x, y, z : position du récepteur ; xs, ys, zs : position du satellite
- b : décalage d'horloge, quatrième inconnue, donc quatre équations
x Trois suffisent en 2D, avec une altitude supposée connue.
x Le cinquième permet de détecter une panne.
x Le sixième permet de l'exclure.
! 4 position, 5 détection (FD), 6 exclusion (FDE). L'altitude barométrique remplace un satellite.
# r28
? Avec cinq satellites, on calcule cinq positions à partir de groupes de quatre. Si elles divergent, il y a une panne, sans savoir laquelle. Avec six, un seul sous-groupe de cinq reste cohérent : le satellite exclu est le fautif.
x Cinq : détection seulement.
x Quatre : une solution unique, aucune redondance.
x Trois : pas de position 3D.
! Prédiction RAIM avant le vol si aucun SBAS n'est utilisé. Une perte de RAIM en approche impose l'interruption, même si la position paraît bonne.
# r29
? Les électrons libres ralentissent le code. Le retard dépend de l'activité solaire, de l'heure locale (maximal vers 14 h) et de l'élévation du satellite.
= Retard en mètres = [[40,3 × TEC|f²]]. Deux fréquences donnent deux équations : on élimine le TEC.
- TEC : nombre d'électrons par m² le long du trajet
- f : fréquence, 1 575,42 MHz pour L1
x La troposphère ajoute 2 à 3 m au zénith, bien modélisés et indépendants de f.
x L'horloge satellite est corrigée par le message de navigation, résidu d'environ 1 à 2 m.
x La relativité, 38 µs par jour, est compensée avant le lancement.
! Le modèle de Klobuchar diffusé corrige environ la moitié de l'erreur. SBAS et double fréquence font beaucoup mieux.
# r30
? Une même erreur de distance produit une zone d'incertitude petite si les lignes se coupent franchement, très allongée si elles sont presque parallèles.
= Erreur de position ≈ DOP × UERE. Avec UERE = 5 m : PDOP 2 donne 10 m, PDOP 8 donne 40 m. GDOP² = PDOP² + TDOP², et PDOP² = HDOP² + VDOP².
- UERE : erreur moyenne de mesure de distance
x Bien répartis, les satellites donnent un DOP faible.
x Le nombre aide, mais seule la géométrie est mesurée.
x Le DOP ne corrige aucune erreur de propagation.
! VDOP est toujours plus mauvais que HDOP, car aucun satellite n'est sous l'horizon. Géométrie idéale : un au zénith et trois à 120°, bas sur l'horizon.
# r31
? Des stations de référence mesurent l'erreur GPS, un centre calcule corrections et intégrité, puis des satellites géostationnaires les diffusent sur L1. L'avion est alerté en moins de 6 s.
x Le GBAS diffuse localement en VHF, 108 à 118 MHz, jusqu'à environ 23 NM.
x Il n'est pas autonome : il améliore GPS. Galileo est une constellation.
x Il n'a pas de lien avec l'inertie.
! SBAS dans le monde : EGNOS, WAAS, MSAS, GAGAN. Il ouvre les minima LPV, jusqu'à 200 ft, sans équipement sur l'aérodrome.
# r32
? Le calcul GNSS est géométrique, sur un ellipsoïde mathématique. Le niveau moyen de la mer suit le géoïde, déformé par la gravité, avec des écarts de −106 à +85 m.
= H = h − N.
- h : hauteur au-dessus de l'ellipsoïde ; N : ondulation du géoïde ; H : altitude AMSL
- France : N proche de +45 à +50 m, soit environ 150 ft
x 1013 est une référence de pression.
x Le QNH est aussi barométrique.
x L'altitude du terrain est une donnée publiée, pas une référence de mesure.
! Une altitude GNSS ne doit pas servir à la séparation verticale : elle diffère du niveau barométrique avec la température et le QNH.
# r33
? Deux avions peuvent avoir la même précision réelle. Avec RNP, le système compare en continu son erreur estimée à la limite et prévient l'équipage. C'est ce qui permet des routes plus proches sans surveillance radar.
= TSE = √(PDE² + FTE² + NSE²).
- PDE : définition de la trajectoire ; FTE : pilotage ; NSE : erreur de navigation
- l'alerte est exigée si la probabilité de dépasser 2 × RNP devient supérieure à 10⁻⁵
x RNP est dans la pratique souvent GNSS, mais la définition porte sur l'alerte.
x Deux pilotes automatiques ne sont demandés que pour certains RNP AR.
x Le radar compense plutôt l'absence d'alerte en RNAV.
! RNAV 10 s'appelle aussi RNP 10 par héritage, mais sans alerte embarquée : c'est l'exception à connaître.
# r34
? L'erreur totale regroupe navigation, pilotage et définition de route. Elle doit rester sous 5 NM pendant 95 % du temps.
? RNAV 5 est utilisée en croisière en Europe (ancien B-RNAV). VOR/DME, DME/DME, INS limité à 2 h ou GNSS peuvent convenir.
x 100 % n'est jamais exigé : la performance est statistique.
x La tolérance est de 5 NM de chaque côté, pas une largeur totale.
x 50 % serait bien trop permissif.
! En gaussienne, 95 % représente environ 2 écarts types : 1 écart type vaut 2,5 NM. RNAV 1 : départs et arrivées. RNP 0,3 : finale LNAV.
# r35
? LPV signifie Localizer Performance with Vertical guidance. Les seuils d'alarme sont serrés, 40 m horizontalement et 35 à 50 m verticalement. Seul SBAS garantit l'intégrité requise.
x Baro-VNAV donne accès aux minima LNAV/VNAV, pas LPV.
x DME/DME n'a pas la précision verticale ni l'intégrité.
x La procédure est GNSS, sans récepteur ILS.
! Hiérarchie : LNAV (MDA), LNAV/VNAV (DA), LP (MDA), LPV (DA jusqu'à 200 ft). Perte de SBAS avant le FAF : revenir à LNAV si autorisé et briefé.
# r36
@ froid
? La trajectoire baro-VNAV est définie par des altitudes. Dans l'air froid, chaque altitude indiquée correspond à une hauteur vraie plus basse. L'erreur est proportionnelle à la hauteur, donc la pente devient plus faible.
= Pente vraie ≈ pente publiée × [[T réelle|T ISA]]. Pour 3° à ISA−40 : 3 × [[248|288]] = 2,6°.
x Plus haute et plus pentue, c'est par air chaud, d'où une température maximale aussi.
x La température ne modifie pas la précision GNSS.
x L'altimètre fonctionne, mais sa conversion est fausse.
! Sous la température minimale publiée, LNAV/VNAV est interdit, sauf compensation approuvée du système. Un PAPI montrant trop de rouge est l'indice visuel.
# r37
? Le calculateur anticipe selon la vitesse sol, l'inclinaison prévue et l'angle de virage, pour rejoindre le segment sans dépassement.
= Rayon R = [[V²|g × tan φ]], anticipation = R × tan([[Δ|2]]). À 250 kt et 25° : R = 1,95 NM. Virage de 90° : début 1,95 NM avant.
- Δ : changement de route ; φ : inclinaison ; V : vitesse sol
x C'est la définition d'un fly-over, au symbole entouré.
x Aucune attente n'est prévue.
x Il n'y a pas besoin d'instruction ATC.
! Fly-over : utilisé surtout pour le MAPt et certains départs. Avec un fort vent arrière, l'anticipation est plus longue et peut sortir de la zone si la vitesse est excessive.
# r38
? Radius to Fix : centre, rayon et point final sont codés. Tous les avions suivent la même trace, ce qui réduit la zone de protection et facilite l'évitement de relief ou de bruit.
= tan φ = [[V²|g × R]]. À 180 kt sol et 2,5 NM : φ = 10,7°. Avec 40 kt de vent arrière, 220 kt : 15,8°.
- V : vitesse sol ; R : rayon imposé
x Une droite vers un point est un leg TF ou CF.
x Un hippodrome est un leg HM, HF ou HA.
x Cap vers une altitude : leg VA.
! L'inclinaison change le long de l'arc à cause du vent. Respecte la vitesse maximale publiée, sinon l'inclinaison nécessaire dépasse la limite du directeur de vol.
# rc1
? Q pour les codes télégraphiques, avec deux critères : vers ou depuis la station, magnétique ou vrai.
= QDR = QDM ± 180. QTE = QDR + déclinaison (est positive). QUJ = QTE ± 180.
? La déclinaison à appliquer dépend du lieu où l'on mesure : à l'avion pour un ADF, à la station pour un VOR ou un gonio.
! Pour tracer sur une carte depuis la station, il te faut un QTE.
x Il part bien de la station, mais il est magnétique : c'est la radiale.
x Il est vrai, mais vers la station.
x Il est magnétique et vers la station.
# rc2
? 7500 intervention illicite, 7600 panne radio, 7700 détresse ou urgence. Ces codes déclenchent une alarme sur l'écran du contrôle.
? Si un code t'a été attribué, garde-le en urgence sauf instruction ou raison particulière. En intervention illicite, 7500, ou 7700 si la situation l'impose.
! Passe par STBY ou change les chiffres dans un ordre qui évite d'afficher un de ces codes par erreur, selon ton équipement.
x 7500 et 7600 sont inversés : l'erreur ferait croire à un détournement.
x 7700 est l'urgence, 7500 l'intervention illicite.
x 7600 est la panne radio et 7700 l'urgence.
# rc3
@ horizon
= Horizon : (R + h)² = R² + d², donc d ≈ √(2 × R × h). Avec R réel, le facteur est 1,06 ; avec [[4|3]] × R pour la réfraction, 1,23. On additionne les horizons des deux antennes.
- R = 3 440 NM ; h converti de ft en NM par 6 076
? Vérification : √(2 × [[4|3]] × [[3 440|6 076]]) = 1,23.
! FL350 et station au niveau de la mer : 1,23 × √35 000 = 230 NM. La racine s'applique à chaque hauteur, jamais à la somme.
x Chaque antenne a son propre horizon. On additionne les deux distances, pas les hauteurs.
x À 10 000 ft, cela donnerait 1 230 NM au lieu de 123.
x Sans la racine, la portée serait proportionnelle à la hauteur, ce que la courbure de la Terre interdit.
# rc4
@ soixante
= Sur un cercle de rayon 60 NM, le périmètre fait 377 NM pour 360°, donc 1,05 NM par degré. Plus exactement, 1 radian = 57,3°, arrondi à 60.
? L'erreur est de 5 % aux petits angles, et diminue vers 20 à 25° parce que la tangente augmente plus vite que l'arc.
! Même règle dans le plan vertical : 1° de pente fait environ 100 ft par NM, car [[6 076|60]] = 101.
x C'est l'écart pour environ 6°.
x Il faudrait 36 NM de distance, ou un angle de 0,6°.
x La règle donne 1 NM. La valeur exacte est 1,05 NM.
# rc5
? Le localizer est réglé pour une largeur de 210 m au seuil (±105 m). Pour une piste de 3 000 m, l'antenne est à 3 300 m environ : arctan([[105|3 300]]) = 1,8°. L'angle réel dépend donc de la longueur de piste ; 2,5° est la valeur nominale retenue à l'examen.
= Glide : pleine échelle à 0,24 × θ. Pour θ = 3°, 0,72°. Au FAF à 10 NM, cela fait 760 ft ; à 1 NM, 76 ft.
! La sensibilité augmente à l'approche : corrections de plus en plus petites. Demi-échelle dépassée sous 1 000 ft, on remet normalement les gaz.
x 10° est la pleine échelle d'un VOR, et 3° la pente elle-même.
x C'est la largeur totale, d'un bord à l'autre, pas l'écart d'un seul côté.
x Les deux valeurs sont inversées.
# rc6
@ pente
= Vz = GS × tan(3°). GS en kt = [[6 076|60]] = 101,3 ft/min. 101,3 × 0,0524 = 5,31, arrondi à 5.
? La règle sous-estime de 6 %. À 140 kt : 700 par la règle, 743 en exact.
! Pour une autre pente, multiplie par [[pente|3]]. Utilise la vitesse sol, pas l'IAS : 20 kt de vent arrière font environ 100 ft/min de plus.
x Cela correspond à une pente de presque 6°.
x Cela correspond à une pente d'environ 1,7°.
x La trajectoire est fixée par rapport au sol. C'est donc la vitesse sol qui compte.
# rc7
? L'antenne VOR rayonne peu vers le haut. Au-dessus d'un angle de site d'environ 40°, soit 50° depuis la verticale, le signal est trop faible.
= Rayon du cône = hauteur × tan(50°) = 1,19 × hauteur. Au FL300 (4,9 NM) : 5,9 NM de rayon, donc 1,5 min à 460 kt pour le traverser.
! Garde le cap pendant la traversée, ne poursuis pas l'aiguille. Le passage est noté au basculement TO vers FROM.
x Les basses hauteurs posent un problème de portée, pas de cône.
x Hors de la couverture, le risque est l'interférence avec une autre balise.
x C'est une erreur de propagation, liée au site.
# rc8
= Kepler : T = 2π × √([[a³|μ]]). a = 6 371 + 20 200 = 26 570 km donne T = 11 h 58, soit une demi-journée sidérale.
- μ : constante gravitationnelle terrestre, 398 600 km³/s²
? Chaque satellite repasse donc au même endroit 4 minutes plus tôt chaque jour. L'inclinaison de 55° laisse les hautes latitudes avec des satellites bas sur l'horizon.
! L1 : 1 575,42 MHz. L5 : 1 176,45 MHz, dédiée à la sécurité. Le segment sol principal est à Colorado Springs.
x Trois plans et 56° décrivent la constellation Galileo.
x Ces chiffres décrivent GLONASS.
x Ce serait une constellation géostationnaire, sans couverture des pôles.
# rc9
? SBAS modélise les erreurs sur un continent, puis les diffuse par satellite. GBAS les mesure sur l'aéroport et envoie corrections, intégrité et trajectoires par VHF, pour plusieurs pistes à la fois.
! Précision GBAS inférieure à 1 m, CAT I et au-delà selon équipement. ABAS, troisième famille, regroupe RAIM et l'aide inertielle ou barométrique.
x Les deux couvertures sont inversées.
x L'augmentation par une centrale embarquée est l'ABAS.
x SBAS surveille lui-même l'intégrité et rend le RAIM inutile dans sa zone.
# rc10
= λ = [[c|f]] = [[3 × 10⁸|9,375 × 10⁹]] = 3,2 cm. Avec une antenne de 70 cm : faisceau ≈ [[70 × 3,2|70]] = 3,2°.
? Une longueur d'onde plus courte verrait les nuages mais serait absorbée. Plus longue, elle traverserait mieux mais demanderait une antenne trop grande pour un nez d'avion.
! À 80 NM, 3,2° couvrent 4,3 NM de large, soit 26 000 ft de haut : l'image est une moyenne d'une grande tranche.
x C'est la bande du DME et du radar secondaire. L'onde serait trop longue pour les gouttes.
x Les gouttes ne renverraient presque rien à cette longueur d'onde.
x La bande est juste, mais à 9 GHz la longueur d'onde est de 3 cm.
# rc11
= λ = [[300|f]], avec λ en mètres et f en MHz. Les bandes sont des puissances de 10 : de 10 à 1 m pour la VHF.
- LF et MF : NDB ; HF : communications océaniques ; VHF : voix, VOR, localizer
- UHF : glide, DME, SSR, GNSS ; SHF : radar météo, radioaltimètre (4,2 à 4,4 GHz)
! Fréquence en hausse : portée de l'onde de sol en baisse, parasites en baisse, antennes plus petites.
x La HF va de 3 à 30 MHz.
x L'UHF va de 300 à 3 000 MHz. Elle contient le DME et l'alignement de descente ILS.
x La MF va de 300 à 3 000 kHz.
# rc12
? LNAV : latéral linéaire, MDA. LNAV/VNAV : vertical barométrique ou SBAS, DA. LP : latéral angulaire SBAS, sans vertical, si un obstacle empêche LPV. LPV : latéral et vertical angulaires.
! LP et LPV ne sont jamais publiés ensemble pour une même approche. Vérifie l'annonce de ton équipement (LPV, L/VNAV, LNAV) avant de choisir la ligne de minima.
x Ce sont les catégories d'approche de précision, ILS, MLS ou GLS.
x Ces approches n'utilisent pas la navigation par satellite.
x Ce sont des spécifications de navigation en route ou en zone terminale.
# gr1
? Trois informations suffisent : l'OBS coupe le ciel en deux par l'axe choisi, l'aiguille indique le côté, le drapeau indique devant ou derrière la station.
= Le drapeau est TO si l'écart entre QDM et OBS est inférieur à 90°, FROM au-delà. L'aiguille vient de la différence radial − OBS, limitée à ±10°.
? Méthode : trace l'axe OBS par la station, regarde dans son sens. Aiguille à droite, l'axe est à droite, donc tu es à gauche. TO : tu es avant la station ; FROM : après.
! Le cap n'intervient jamais. Les quatre avions de la carte ont des caps au hasard pour te tromper.
# gr2
? La barre centrale représente la route sélectionnée, la maquette l'avion. L'écart entre les deux, compté en points, est angulaire pour un VOR.
= Écart = points × 2°. FROM : radial = course ± écart. TO : le QDM vaut course ± écart, puis radial = QDM ± 180.
? Sens : barre à droite avec FROM, tu es à gauche de la course, donc sur un radial plus petit. Avec TO et barre à droite, le QDM est plus grand que la course.
! Vérifie par un croquis pour TO : c'est là que le signe est le plus souvent inversé.
# gr3
? Le RMI combine cap et gisement : la rose tourne avec le compas asservi, l'aiguille avec l'ADF ou le VOR. La pointe donne la route magnétique vers la station.
= QDM = cap magnétique + gisement. QDR = QDM ± 180, lu à la queue.
? Pour un VOR, l'instrument calcule le gisement à partir du radial et du cap. En cas de panne du compas, l'aiguille VOR garde un QDM juste, tandis que l'aiguille ADF garde un gisement juste.
! La déviation du compas affecte le QDM d'un NDB, pas celui d'un VOR.
# gr4
? Le RBI a une rose fixe, zéro au nez de l'avion. Il ne connaît pas le cap : l'aiguille indique seulement l'angle depuis le nez.
= QDM = CM + gisement, moins 360 si le total dépasse 360. QDR = QDM ± 180. Avec vent, le cap à suivre est QDM ± dérive.
! Suivi avec vent : la dérive est stable quand gisement et correction s'opposent exactement. Poursuivre l'aiguille à zéro mène à une trajectoire courbe, le « homing ».
# gr5
? Un radial est une demi-droite issue de la station. Deux radiaux se coupent en un seul point. Le meilleur croisement est à 90°.
= Zone d'erreur ≈ [[erreur angulaire × distance|60 × sin(angle de croisement)]]. À 60 NM, 5° d'erreur font 5 NM à 90° et 10 NM à 30°.
? Les radiaux sont magnétiques à la station : utilise la rose VOR imprimée, qui inclut déjà la déclinaison.
! Un radial est un QDR : pars de la station vers l'extérieur. Au crayon, choisis deux VOR dont les radiaux se croisent entre 60 et 120°.
# gr6
? Les barres figurent l'axe et le plan, la maquette l'avion. Barre à droite : l'axe est à droite, tu es à gauche. Barre en haut : le plan est au-dessus, tu es trop bas.
= Un point localizer vaut 1,25° sur une échelle à deux points ; un point glide, 0,36°. À 5 NM du seuil : un point de localizer ≈ 0,15 NM si l'antenne est 1,7 NM derrière le seuil, un point de glide ≈ 190 ft.
? En back course avec un CDI classique, le sens latéral s'inverse. Avec un HSI, règle la route frontale pour garder une lecture directe.
! Lis séparément les deux axes, puis compare avec l'altitude et la distance publiées.
# gr7
? L'onde de sol s'atténue vite en HF. L'onde d'espace ne revient qu'à partir de l'angle critique : entre les deux, rien n'est reçu.
= Zone de silence = distance de saut − portée de l'onde de sol.
? Augmenter la fréquence réduit l'onde de sol et allonge la distance de saut : la zone de silence s'agrandit des deux côtés. La nuit, l'ionisation plus faible l'agrandit aussi.
! Distance de saut : depuis l'émetteur. Zone de silence : depuis la fin de l'onde de sol. Un seul saut par la couche F couvre au maximum environ 1 700 à 2 200 NM, selon sa hauteur.
# gr8
@ soixante
? L'écart entre deux radiaux grandit proportionnellement à la distance. La règle évite la trigonométrie.
= Longueur d'arc = distance × angle en radians = [[d × angle|57,3]] ≈ [[d × angle|60]].
- d : distance à la station en NM ; angle : écart en degrés
! Valable jusqu'à environ 20°. Dans l'autre sens : angle = [[60 × écart|distance]]. Sur un CDI, un point VOR vaut 2°.
# gr9
@ dme
? Le DME mesure le trajet de l'onde en ligne droite. La distance au sol est le côté horizontal du triangle.
= Pythagore : oblique² = sol² + hauteur², donc sol = √(oblique² − hauteur²).
- hauteur en NM : [[hauteur en ft|6 080]]
- hauteur au-dessus de la station, donc altitude moins altitude de la station
! Erreur négligeable si la distance dépasse 1 NM par 1 000 ft : elle est alors sous 1,5 %. À la verticale, le DME affiche la hauteur : 6 NM vers FL360.
# gr10
@ pente
= Vz = GS × tan(3°). 1 kt = 101,3 ft/min et tan(3°) = 0,0524, donc Vz = 5,31 × GS. On arrondit à 5 × GS, ou [[GS|2]] × 10.
- GS : vitesse sol, car la pente est définie par rapport au sol
? Écart de la règle : 6 % trop faible, soit environ 45 ft/min à 140 kt.
! Contrôle de cohérence : 300 à 320 ft de perte par NM. Un vario nécessaire supérieur à 1 000 ft/min signale un fort vent arrière ou une pente anormale.
# gr11
@ horizon
? Chaque antenne voit jusqu'à son propre horizon. La liaison est possible tant que les deux horizons se rejoignent.
= d = √(2 × [[4|3]] × R × h) pour chaque antenne, soit 1,23 × √h avec h en ft et d en NM. Le facteur [[4|3]] traduit la réfraction normale.
- h1 : altitude de l'avion ; h2 : altitude de l'antenne au sol
! La somme porte sur les racines : √h1 + √h2, jamais √(h1 + h2). Relief et puissance réduisent encore cette valeur maximale.
# gr12
@ echo
? L'écho le plus lointain doit revenir avant l'émission suivante. Sinon, il apparaît comme un écho proche.
= Temps disponible = [[1|PRF]]. Pendant ce temps, l'onde parcourt [[c|PRF]], aller et retour. On divise par 2.
- c = 162 000 NM/s ; PRF en impulsions par seconde
! Doubler la PRF divise la portée par deux. En pratique, un temps mort pour l'affichage réduit encore la valeur. Équivalent métrique : [[150 000|PRF]] en km.
# gr13
? Quand l'écho disparaît, c'est que le bas du faisceau passe juste au-dessus du sommet réfléchissant. Il faut donc retirer la moitié de la largeur à l'inclinaison de l'antenne.
= Règle du 1 sur 60 en vertical : 1° à 1 NM = [[6 076|60]] ≈ 100 ft. Hauteur relative = distance × (inclinaison − [[largeur|2]]) × 100.
- distance en NM, angles en degrés, résultat en ft au-dessus de l'avion
? On ajoute l'altitude de l'avion, puisque l'antenne stabilisée mesure par rapport à l'horizontale.
! Le vrai sommet est plus haut : la partie glacée renvoie peu. Marge conseillée au-dessus d'un Cb : au moins 5 000 ft, sinon contourne.
# gr14
@ soixante
? En volant perpendiculairement aux radiaux, l'arc parcouru et l'angle balayé donnent la distance. La vitesse disparaît si l'on raisonne en temps.
= Arc = [[distance × degrés|60]]. Arc = GS × minutes, distance = GS × temps vers la station. En remplaçant : temps = [[60 × minutes|degrés]].
- distance = [[GS × temps|60]] si GS est en kt et le temps en minutes
! Valable pour de petits angles, au travers, sans vent. Pour la distance : [[TAS × minutes|degrés]] en NM.
`);
