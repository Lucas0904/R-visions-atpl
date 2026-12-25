ATPL.lesson(String.raw`
# m01
? La tropopause est le niveau où s'arrête le brassage convectif. À l'équateur, le chauffage au sol est fort et l'air humide : la convection monte jusque vers 16 à 18 km, contre environ 8 km aux pôles.
? La troposphère étant deux fois plus épaisse, la décroissance de température s'applique sur deux fois plus de hauteur. Le point de départ est plus chaud, mais l'arrivée est plus froide : de −75 à −80 °C, contre −45 à −50 °C au-dessus des pôles.
= Au niveau de la mer, +27 °C à l'équateur. En perdant 6,5 °C par km sur 16 km : 27 − 104 = −77 °C. Au pôle, −20 °C en surface et une décroissance plus faible (inversions fréquentes) sur 8 km donnent environ −50 °C.
x Elle est bien plus haute, mais la décroissance se poursuit plus longtemps, donc elle est plus froide.
x C'est l'inverse pour la hauteur : une colonne d'air chaud est plus épaisse entre deux pressions.
x C'est la description de la tropopause polaire, basse et relativement chaude.
! Au-dessus de FL400, l'air est plus froid sous les tropiques qu'aux latitudes moyennes. La tropopause est discontinue au niveau des jets, où elle change brusquement de hauteur.
# m02
? L'atmosphère type décroît de 6,5 °C par km jusqu'à 11 km, puis reste isotherme jusqu'à 20 km. Le FL390 est à environ 11,9 km, donc déjà dans la couche isotherme.
= 15 − 6,5 × 11 = −56,5 °C. En pieds : 11 000 m = 36 090 ft, et 1,98 × 36,09 = 71,5 °C de baisse.
x −63 °C vient de 15 − 2 × 39 : le calcul prolonge le gradient au-delà de la tropopause ISA.
x −50 °C correspond environ au FL325.
x −45 °C correspond environ au FL300.
! Au-dessus du FL360, l'écart ISA se calcule toujours avec −56,5 °C.
# m03
? L'altitude densité est l'altitude à laquelle on trouverait, en ISA, la densité réelle. L'air chaud est moins dense à pression égale : il se comporte comme l'air d'une altitude plus élevée.
= Loi des gaz : ρ = [[P|r × T]]. À pression fixe, +1 °C sur 288 K réduit ρ de 0,35 %. Or en ISA la densité baisse d'environ 0,29 % par 100 ft. Le rapport donne près de 120 ft par degré.
- r : 287 J/(kg·K)
- 118,8 ft par °C : valeur exacte la plus citée
x Plus basse, ce serait par temps plus froid que l'ISA.
x Égale seulement à ISA pile et en air sec.
x L'altitude vraie dépend de la colonne d'air sous l'avion, pas de la densité locale.
! Altitude densité = altitude pression + 120 × (OAT − ISA). L'humidité l'augmente encore un peu, car la vapeur est plus légère que l'air sec.
# m04
@ geo
? L'air part des hautes vers les basses pressions. Dès qu'il bouge, Coriolis le dévie à droite dans l'hémisphère nord. La force augmente avec la vitesse jusqu'à équilibrer exactement le gradient : à ce moment, le vent est parallèle aux isobares.
= Équilibre : [[1|ρ]] × [[ΔP|Δn]] = 2 × Ω × V × sin(φ), donc V = [[ΔP|2 × ρ × Ω × sin(φ) × Δn]].
- Δn : distance entre isobares, d'où le vent fort quand elles sont serrées
- Ω : rotation terrestre, 7,29 × 10⁻⁵ rad/s
- φ : latitude ; la formule n'a plus de sens près de l'équateur, où sin(φ) tend vers 0
- ρ : densité, donc à même gradient le vent est plus fort en altitude
x Basse pression à droite, c'est l'hémisphère sud.
x Traverser les isobares vers la basse demande un frottement, donc la couche limite.
x Aucun équilibre ne pousse l'air vers la haute pression.
! À même écart entre isobares, le géostrophique est plus fort aux basses latitudes. Conditions : isobares droites, pas de frottement, au-dessus de 2 000 à 3 000 ft.
# m05
? Sur une trajectoire courbe, la somme des forces ne doit pas être nulle : il faut une résultante vers le centre de courbure. Autour d'une dépression, cette résultante est vers la basse. Le gradient doit donc dépasser Coriolis, ce qui impose un vent plus faible.
= Dépression : gradient = Coriolis + centrifuge. Anticyclone : Coriolis = gradient + centrifuge. En notant f = 2 × Ω × sin(φ), on a V + [[V²|f × r]] = Vg autour d'une basse, et V − [[V²|f × r]] = Vg autour d'une haute.
- Vg : vent géostrophique ; r : rayon de courbure
x Plus fort que le géostrophique, c'est le cas anticyclonique.
x L'égalité suppose des isobares droites, avec r infini.
x La règle est identique dans les deux hémisphères : seul le sens de rotation change.
! Autour d'une dépression, sous-géostrophique ; autour d'un anticyclone, sur-géostrophique. En réalité, les dépressions restent plus ventées parce que leur gradient est bien plus fort.
# m06
? Le frottement réduit V. Coriolis, proportionnelle à V, diminue aussi et ne compense plus le gradient : le vent traverse les isobares vers la basse. En hémisphère nord, la basse est à gauche du vent, donc la direction recule.
= Ordres de grandeur au sol : sur terre, environ 30° de rotation et moitié de la vitesse ; sur mer, 10 à 15° et environ 70 %. Exemple : 270° / 30 kt à 2 000 ft donne environ 240° / 15 kt au sol.
x « Veers » vaut en montée, ou en descente dans l'hémisphère sud.
x La vitesse ne peut pas augmenter en se rapprochant de la surface, hors jet de basse couche.
x Les deux termes sont faux pour une descente.
! De jour, la convection mélange l'air et réduit l'écart entre sol et altitude. De nuit, l'inversion découple les couches : vent calme au sol et cisaillement au-dessus.
# m07
@ geo
? Une dérive à droite signifie un vent venant de la gauche. Dos à ce vent, la basse est à ta gauche, c'est-à-dire devant l'avion. À FL constant, tu suis une surface isobare qui s'abaisse vers la basse.
= Pente d'une surface isobare : [[Δz|Δx]] = [[f × V|g]], avec V la composante traversière du géostrophique. À 45° de latitude, 40 kt de travers font perdre environ 130 ft sur 100 NM, donc 400 ft sur 300 NM.
- f = 2 × Ω × sin(φ), soit 1,03 × 10⁻⁴ s⁻¹ à 45°
x Vers la haute pression, la dérive serait à gauche.
x Constante uniquement sans composante traversière.
x La phrase se contredit : voler vers une basse à FL constant fait descendre l'altitude vraie.
! Dérive à droite dans le nord : tu descends sans le voir. C'est aussi le principe de la navigation isobarique et du D-value (altitude vraie − altitude pression).
# m08
? Le sol a une capacité thermique bien plus faible que la mer, qui en plus brasse sa chaleur en profondeur. L'air se dilate au-dessus de la terre, les surfaces isobares s'y soulèvent, l'air s'écoule vers la mer en altitude et la pression baisse au sol : l'air marin entre.
? Ordres de grandeur sous nos latitudes : 10 à 15 kt, 1 000 à 2 000 ft d'épaisseur, 10 à 15 NM de pénétration. Coriolis le fait tourner vers la droite en cours d'après-midi, jusqu'à presque parallèle à la côte.
x Un vent de terre de jour irait contre le gradient thermique local.
x La nuit, le contraste s'inverse et la brise vient de la terre.
x La brise est une circulation locale, sans front synoptique.
! Le front de brise peut lever une ligne de cumulus, changer brutalement le vent sur un terrain côtier et y ramener du brouillard d'advection.
# m09
@ gradients
? Au vent, l'air monte en refroidissant de 3 °C par 1 000 ft jusqu'à la condensation, puis de 1,8 °C seulement, grâce à la chaleur latente. S'il perd son eau par précipitation, il redescend presque entièrement au gradient sec.
= Exemple : 15 °C au sol, base à 2 000 ft, crête à 8 000 ft. Montée : 15 − 6 − 6 × 1,8 = −1,8 °C. Descente avec base sous le vent à 8 000 ft : −1,8 + 8 × 3 = 22,2 °C. Gain de 7 °C.
x La descente adiabatique comprime l'air, donc elle le réchauffe.
x L'eau est restée au vent en pluie : le point de rosée a baissé.
x Le plafond bas est du côté au vent. Sous le vent, on trouve un ciel dégagé au-delà du mur de foehn.
! Une partie du foehn existe sans pluie, par simple descente d'air venu de plus haut. Dans tous les cas : ondes, rotors et turbulence sous le vent.
# m10
? La CAT vient du cisaillement, pas de la vitesse. Du côté froid, le vent décroît très vite sur une courte distance horizontale, et la surface frontale ajoute du cisaillement vertical.
= Critère de Richardson : Ri = [[N²|S²]]. Quand Ri passe sous 0,25 environ, le cisaillement l'emporte sur la stabilité et l'écoulement devient turbulent.
- N² : stabilité statique de la couche
- S : cisaillement vertical du vent, soit [[dV|dz]]
x Loin sous le cœur et du côté chaud, les isotachs sont espacées.
x Au centre du cœur, le gradient de vitesse passe par zéro.
x Haut dans la stratosphère, la forte stabilité et le vent plus faible limitent la turbulence.
! Repères : isotachs serrées, courbure marquée du jet, jet au-dessus d'un relief. En CAT avec vent de travers, change de niveau en suivant la température : si elle augmente, monte ; si elle diminue, descends.
# m11
? Le jet naît du contraste thermique du front polaire. Le vent augmente avec l'altitude tant que l'air chaud reste d'un même côté, et atteint son maximum là où le gradient horizontal de température s'inverse, près de la tropopause.
= Vent thermique : la variation de V entre deux niveaux est proportionnelle au gradient horizontal de température moyen de la couche. Dos au vent dans l'hémisphère nord, l'air froid est à gauche.
x À 700 hPa (FL100), une petite partie seulement du vent thermique s'est accumulée.
x À 500 hPa, le vent est fort mais pas maximal. En coupe, le front est à 500 hPa à peu près sous le cœur du jet.
x 100 hPa (FL530) est plus proche du jet tropical d'est.
! Le cœur est dans l'air chaud, sous la tropopause tropicale, et au-dessus de l'air froid. En traversant du sud au nord sous le cœur, l'OAT baisse.
# m12
@ gradients
? On compare le gradient réel aux deux gradients d'une particule soulevée. À 2,5 °C, une particule sèche (3 °C) devient plus froide que l'air ambiant et redescend. Une particule saturée (1,8 °C) reste plus chaude et continue.
= Flottabilité : a = g × [[Tp − Ta|Ta]].
- Tp : température de la particule ; Ta : température ambiante, en kelvins
x Stabilité absolue : le gradient devrait être inférieur à 1,8 °C.
x Instabilité absolue : il devrait dépasser 3 °C, ce qui n'arrive guère que près d'un sol surchauffé.
x Isotherme veut dire gradient nul.
! L'instabilité conditionnelle est l'état le plus courant de la troposphère. Il faut un soulèvement jusqu'au niveau de convection libre pour la déclencher.
# m13
@ gradients
? Si l'air ambiant refroidit moins vite que la particule saturée, il refroidit forcément moins vite que la sèche. Toute particule soulevée devient donc plus froide et plus dense que son environnement.
= Condition : ELR < SALR < DALR. À 500 hPa et −20 °C, le SALR approche déjà 2,5 °C par 1 000 ft : la limite dépend de la température.
x Au-dessus du DALR, l'instabilité est absolue.
x Entre les deux, elle est conditionnelle.
x ELR = DALR donne un équilibre neutre pour l'air sec et instable pour l'air saturé.
! Air stable : stratus, visibilité médiocre, air calme, ondes. Air instable : cumulus, averses, bonne visibilité, turbulence.
# m14
? Le point de rosée ne dépend que de la pression de vapeur, donc de la quantité d'eau et de la pression totale. Ni l'une ni l'autre ne change. La pression de vapeur saturante, elle, chute avec la température.
= HR = [[e|es(T)]] × 100. L'approximation de Magnus donne es(T) = 6,11 × 10 puissance [[7,5 × T|237,3 + T]] : elle double environ tous les 10 °C.
- e : pression de vapeur réelle ; es : pression de vapeur saturante
x Le point de rosée ne monte que si l'on ajoute de la vapeur.
x L'humidité relative ne baisse qu'en réchauffant.
x Le point de rosée ne baisse qu'en asséchant ou en diminuant la pression.
! Repère : HR ≈ 100 − 5 × (T − Td). Un spread de 2 °C le soir par ciel clair annonce le brouillard.
# m15
? En montant, la particule se détend et fournit du travail, prélevé sur sa chaleur interne. Si elle est saturée, la vapeur se condense et rend sa chaleur latente, ce qui compense une partie du refroidissement.
= Air sec : [[dT|dz]] = [[g|cp]] = [[9,81|1 005]] = 0,0098 K/m, soit 3 °C par 1 000 ft. Air saturé : le même terme moins la chaleur latente, [[L × dq|cp × dz]].
- cp : 1 005 J/(kg·K) ; L : environ 2,5 MJ/kg
- dq : vapeur condensée, importante dans l'air chaud, presque nulle à −40 °C
x La condensation libère de la chaleur, elle n'en absorbe pas. L'absorption concerne l'évaporation.
x L'air saturé est au contraire légèrement moins dense que l'air sec à même T et P.
x La vitesse d'ascension ne change pas le gradient.
! SALR : environ 1,2 °C par 1 000 ft dans l'air tropical très humide, 1,8 aux latitudes moyennes, presque 3 à la tropopause.
# m16
? Sans nuages, le sol perd sa chaleur par rayonnement infrarouge et refroidit l'air humide par contact jusqu'au point de rosée. Un vent de 2 à 8 kt répartit le refroidissement sur quelques centaines de pieds. Calme plat : seulement rosée ou brouillard mince.
x Les nuages renvoient l'infrarouge vers le sol et limitent le refroidissement.
x L'air sec n'atteint pas la saturation et 15 kt mélangent l'air avec les couches supérieures.
x C'est le brouillard d'advection.
! Formation en fin de nuit, souvent aggravée juste après le lever du soleil quand le premier mélange démarre. Dissipation par insolation ou vent. Une couche de nuages qui arrive au-dessus en journée retarde sa dissipation.
# m17
? L'air chaud et humide est refroidi par la surface jusqu'à son point de rosée. Le refroidissement est entretenu par le déplacement, donc le brouillard supporte jusqu'à 15 kt environ et ne dépend pas de la nuit.
x Air froid sur eau chaude : l'eau s'évapore dans l'air froid et recondense, c'est le brouillard d'évaporation ou « arctic smoke ».
x C'est le brouillard de rayonnement, limité à la terre.
x C'est le brouillard de pente, par refroidissement adiabatique.
! Cas types : air tropical maritime sur la Manche au printemps, air doux sur sol enneigé. Au-delà de 15 kt, il se soulève en stratus bas.
# m18
? Le nimbostratus résulte d'un soulèvement lent et étendu, en général devant un front chaud. Son épaisseur, souvent plus de 10 000 ft avec un sommet froid, permet le processus de Bergeron et une pluie durable.
? Une ascendance de quelques cm/s donne du continu ; plusieurs m/s donnent des averses.
x Le cirrostratus est en cristaux et trop haut : ses précipitations s'évaporent.
x L'altocumulus ne donne au mieux que de la virga.
x Le stratus est mince, à faible ascendance : bruine ou neige en grains.
! Ns : givrage modéré prolongé entre 0 et −15 °C, et Cb possibles noyés dans la masse. Sur TEMSI, cherche EMBD CB.
# m19
? Les gouttes grossissent par collision et coalescence. Une ascendance très faible ne peut soutenir que des gouttes minuscules, qui tombent vite d'un nuage peu épais.
? Taille : bruine de 0,2 à 0,5 mm, pluie de 0,5 à 5 mm. Vitesse de chute : environ 1 à 2 m/s contre 9 m/s pour les plus grosses gouttes.
x Le Cb a de fortes ascendances, donc de grosses gouttes ou de la grêle, sous forme d'averses.
x Le TCu donne également des averses.
x L'altocumulus est trop haut et trop mince.
! Bruine signifie nuages bas et visibilité réduite. FZDZ est particulièrement dangereuse : elle ruisselle derrière les zones dégivrées avant de geler.
# m20
? Le front chaud est incliné, avec l'air chaud au-dessus de l'air froid. La neige fond dans la couche chaude, puis la pluie traverse l'air froid négatif. Sans noyaux glacigènes, les gouttes restent surfondues et gèlent au contact.
? L'épaisseur de la couche froide décide : mince, pluie verglaçante ; épaisse, granules de glace (PL), signe de pluie verglaçante au-dessus.
x Derrière un front froid, l'air chaud est rejeté en altitude avec une pente forte : la zone est étroite et l'air au sol est froid.
x Dans le secteur chaud, la température au sol est positive.
x En haut du Cb, on trouve surtout des cristaux et de la neige.
! Glace claire en quelques minutes. Sortie : monter dans l'air chaud si l'on est sûr de l'atteindre, sinon demi-tour. Ne pas descendre plus loin dans l'air froid.
# m21
? Le front est dans un creux de pression. Les isobares y forment un angle : le vent passe du sud-ouest au nord-ouest en le franchissant. L'air froid, plus dense, alourdit ensuite la colonne et la pression remonte.
x Le recul du vent et la pression en baisse précèdent le front, ils ne le suivent pas.
x La température baisse par définition, puisque l'air froid remplace l'air chaud.
x Aucun front froid actif ne donne une hausse de température au passage.
! Les passages de front, chaud ou froid, font virer le vent dans l'hémisphère nord et reculer dans le sud. En vol vers un front, l'OAT et la dérive te le confirment.
# m22
? L'air chaud monte lentement sur la surface frontale. À 1:150, un cirrus à 30 000 ft, soit 5 NM de hauteur, serait à environ 750 NM en avant du front au sol. En pratique, on le voit souvent dès 400 à 600 NM.
= Distance horizontale = hauteur × 150. Base de l'As à 10 000 ft, 1,65 NM : 250 NM devant le front. À 25 kt d'avance, cela donne environ 10 heures.
x C'est l'ordre inverse, vu en s'éloignant de l'arrière vers l'avant.
x Le développement cumuliforme annonce un front froid ou de l'instabilité.
x Cette suite mélange des familles sans lien avec un glissement stable.
! Baisse de pression régulière, plafond qui descend, vent qui recule légèrement : front chaud en approche. Pluie dès l'altostratus épais.
# m23
? La mer plus chaude réchauffe la base et l'humidifie. Le gradient vertical augmente dans les basses couches : convection, cumulus et averses. Le brassage emporte brumes et particules, d'où la bonne visibilité.
x Stable avec bruine, c'est le tropical maritime qui remonte sur une mer froide.
x Le brouillard de rayonnement ne se forme pas sur la mer et exige de la stabilité.
x Le passage sur la mer humidifie la masse d'air.
! Compare toujours température de l'air et surface : surface plus chaude, instable ; surface plus froide, stable. Le polaire maritime revenant par le sud peut être stable à la base et instable au-dessus.
# m24
? Le front froid progresse presque à la vitesse du géostrophique, le front chaud à environ deux tiers. Il finit par le rattraper près du centre et le secteur chaud est rejeté en altitude.
? Occlusion froide : l'air derrière est plus froid et soulève tout ; fréquente en été en Europe de l'Ouest. Occlusion chaude : l'air postérieur est moins froid et passe au-dessus de l'air antérieur ; fréquente en hiver.
x Le front chaud est plus lent, il ne peut pas rattraper l'autre.
x Deux fronts de même nature ne définissent pas une occlusion.
x Un front froid qui s'arrête devient quasi stationnaire.
! L'occlusion marque la maturité puis le comblement de la dépression. Le point triple, jonction des trois fronts, est souvent la zone la plus active.
# m25
? L'air descend et se comprime. Le bas de la couche subsidente se réchauffe davantage que l'air au contact du sol, d'où une inversion vers 1 500 à 5 000 ft. L'humidité et les polluants restent dessous.
= Une couche qui descend se réchauffe de 3 °C par 1 000 ft. Le sommet descend plus que la base, qui est bloquée par le sol : il se réchauffe plus, donc le gradient se réduit puis s'inverse.
x La subsidence stabilise l'atmosphère, donc pas d'orages.
x Un gradient fort demanderait une surface chaude ou un air froid en altitude.
x La pluie continue demande un soulèvement étendu.
! Hiver : gris et brumeux sous l'inversion, grand beau au-dessus. Été : le soleil dissipe le plus souvent la grisaille. Le vent change parfois nettement à l'inversion.
# m26
? L'air froid isolé à 500 hPa au-dessus d'un sol chaud donne un fort écart de température sur la hauteur : l'instabilité est maximale l'après-midi. Le mouvement est lent et peu prévisible.
? En surface, l'effet est souvent masqué, car la colonne froide n'est pas associée à une dépression fermée.
x L'advection suppose de l'air doux sur surface froide, donc de la stabilité.
x L'air est instable sur toute son épaisseur.
x La bruine demande un nuage stable et mince.
! Cherche un centre fermé sur 500 hPa avec des températures plus basses qu'autour. Un écart T850 − T500 de plus de 28 à 30 °C indique un risque orageux marqué.
# m27
? L'air qui converge vers la dépression doit être dévié pour tourner autour. Sans Coriolis, il comble directement la dépression.
= f = 2 × Ω × sin(φ). À 5° : 1,3 × 10⁻⁵ s⁻¹, soit huit fois moins qu'à 45°. À l'équateur : 0.
x La mer équatoriale est chaude, souvent plus de 27 °C.
x La tropopause y est la plus haute du globe.
x L'humidité y est très élevée.
! Trois conditions à citer : mer à plus de 26,5 °C sur une cinquantaine de mètres, latitude supérieure à 5°, cisaillement vertical faible. Le cyclone s'affaiblit sur terre, privé de chaleur latente.
# m28
? Le maximum de chauffage suit le soleil, au zénith du tropique du Cancer en juin. L'inertie thermique décale la réponse d'un à deux mois. Sur les continents, l'amplitude est bien plus forte que sur l'océan.
x En janvier, elle est à sa position la plus méridionale.
x En mars, elle est proche de l'équateur et remonte.
x En novembre, elle redescend vers le sud.
! Juillet : jusqu'à environ 20° N sur l'Afrique de l'Ouest et 30° N ou plus sur l'Asie. Janvier : jusque vers 20° S sur l'Afrique australe et l'Australie. Sur l'Atlantique, elle reste au nord de l'équateur presque toute l'année.
# m29
? C'est l'alizé de nord-est venant du Sahara, au nord de l'ITCZ lorsqu'elle est au sud, en hiver. Très sec, il transporte de la poussière jusqu'au golfe de Guinée et parfois jusqu'à FL100 ou plus.
x C'est la mousson d'été de sud-ouest.
x C'est la bora, catabatique et froide.
x La mer Rouge ne connaît pas ce vent sous ce nom.
! Visibilité sous 1 000 m possible pendant plusieurs jours, sans plafond net. L'ITCZ forme la limite avec la mousson de sud-ouest.
# m30
? Une grosse goutte à température proche de 0 °C ne gèle pas d'un coup : seule une fraction gèle à l'impact, et le reste ruisselle avant de geler, sans emprisonner d'air. D'où une glace lisse, dense et transparente.
= Fraction gelée à l'impact ≈ [[écart sous 0 °C|80]], car il faut 80 cal pour geler 1 g d'eau et 1 cal pour le réchauffer de 1 °C. À −8 °C : 10 % seulement, le reste s'étale.
x Les petites gouttes très froides gèlent sur place : givre blanc.
x Sous −40 °C, il n'y a plus d'eau surfondue et les cristaux n'adhèrent pas à la cellule. Ils menacent les moteurs et les pitots.
x La neige sèche rebondit.
! Nuages cumuliformes et pluie verglaçante : glace claire. Stratiformes : givre blanc. La glace peut se former avec une TAT légèrement positive, car l'écoulement refroidit localement.
# m31
? L'air soulevé par la crête est ramené vers le bas par la stabilité, dépasse son niveau d'équilibre et oscille sous le vent. Le vent croissant avec l'altitude garde l'énergie piégée dans la couche et la propage en aval.
= Longueur d'onde ≈ [[2π × V|N]].
- V : vent moyen dans la couche ; N : fréquence de Brunt-Väisälä, environ 0,01 à 0,02 s⁻¹
- 20 m/s et N = 0,015 : environ 8 km entre deux crêtes
x Parallèle à la crête, le vent n'est pas soulevé.
x Sans vent, aucune onde.
x L'air instable convecte au lieu d'osciller.
! Signes : lenticulaires, rotors, nuage en chapeau. Franchis avec marge, à 45° de la crête, avec au moins 2 000 ft au-dessus. Des descendances de plus de 1 000 ft/min sont possibles en air parfaitement lisse.
# m32
? Au stade mature, les précipitations deviennent trop lourdes pour l'ascendance. Elles tombent, entraînent l'air et le refroidissent par évaporation : une descendance naît à côté de l'ascendance. Leur frontière concentre le cisaillement.
? Durée d'une cellule ordinaire : 15 à 20 min de cumulus, 15 à 30 min de maturité, puis dissipation. Dans une supercellule, le cisaillement sépare les deux courants et la cellule dure des heures.
x Cumulus : ascendance seule, sans pluie au sol.
x Dissipation : descendance seule, l'alimentation en air chaud est coupée.
x « Pre-frontal » n'est pas un stade de vie.
! La première pluie au sol marque l'entrée dans le stade le plus dangereux : grêle, foudre, rafales, microrafales. Garde au moins 20 NM des cellules sévères.
# m33
@ rafale
? La vitesse sol ne change pas instantanément à cause de l'inertie. TAS = vitesse sol + vent de face : si le vent chute de 20 kt, l'IAS perd 20 kt. La portance, proportionnelle à V², diminue et l'avion s'enfonce.
= De 140 à 120 kt : ([[120|140]])² = 0,73. L'avion perd 27 % de portance à incidence constante. Regagner 20 kt avec une accélération de 1 kt par seconde demande 20 secondes.
x IAS en hausse : c'est l'arrivée d'un vent de face.
x Moins de portance ne peut pas faire monter.
x Le vent uniforme n'affecte pas l'IAS, mais une variation rapide du vent, si.
! Réaction : poussée maximale, automatismes ou assiette selon la procédure windshear, sans changer train ni volets avant d'être sorti. Exploite les annonces des avions précédents.
# m34
@ rafale
? Un rabattant concentré touche le sol et s'étale en étoile. Moins de 4 km de diamètre, durée totale souvent de 5 à 15 min, pic de 2 à 4 min. Au-delà de 4 km, on parle de macrorafale.
? La variation de vent entre les deux côtés atteint en moyenne 50 kt et peut dépasser 100 kt. Le rabattant peut dépasser 6 000 ft/min.
x 50 km et plusieurs heures correspond à un système orageux entier.
x La petite taille est juste, mais aucun rabattant isolé ne dure des heures.
x 100 km ne correspond pas à un phénomène de quelques minutes.
! Une microrafale sèche se forme sous un cumulus à base haute avec virga : air très sec sous le nuage, écart T − Td élevé. L'évaporation refroidit et accélère l'air.
# m35
? CAVOK remplace visibilité, RVR, temps présent et nuages quand quatre conditions sont réunies ensemble : 10 km ou plus, pas de nuage sous 5 000 ft ou sous la MSA la plus élevée, pas de CB ni TCU, aucun temps significatif.
x Ces valeurs sont proches des minima VFR en CTR, sans lien avec CAVOK.
x Un BKN à 8 000 ft est compatible si aucune MSA n'est plus haute.
x 8 km est insuffisant, et le TCU est aussi exclu.
! Près d'un relief avec une MSA de 9 000 ft, l'absence de nuage doit aller jusqu'à 9 000 ft. CAVOK n'exclut ni vent fort ni cisaillement.
# m36
? TEMPO : chaque épisode dure moins d'une heure et le cumul reste sous la moitié de la période. Entre les épisodes, les conditions dominantes s'appliquent.
? Exemple : TEMPO 1218 donne au total moins de 3 heures sur les 6.
x Un épisode de plus d'une heure serait décrit par BECMG ou FM.
x Un changement pour toute la période est l'état dominant.
x Aucune limite de 10 minutes n'existe dans le code TAF.
! En planification, un TEMPO lié à des averses ou orages est traité autrement qu'un TEMPO persistant de brouillard. Vérifie le tableau de ton manuel d'exploitation. PROB30 et PROB40 peuvent se combiner à TEMPO.
# m37
? Un phénomène dangereux évolue vite, donc la validité est courte. La limite est de 4 h, et de 6 h pour cendres et cyclones tropicaux, plus étendus et mieux suivis.
? L'émission ne doit pas précéder la validité de plus de 4 h, et de 12 h pour cendres et cyclones.
x 9 heures correspond à la durée d'anciens TAF courts.
x 12 heures est l'avance maximale d'émission pour cendres et cyclones, pas la validité.
x 24 heures est une durée de TAF.
! SIGMET : tous avions, phénomènes sévères. AIRMET et GAMET : basses couches. Un SIGMET est valable pour la FIR indiquée, regarde les FIR voisines sur la route.
# m38
? METAR et TAF servent aux arrivées et départs : la hauteur utile est au-dessus du terrain. Groupe BKN014 : 1 400 ft au-dessus de l'aérodrome.
= Altitude de la base = hauteur du METAR + altitude de l'aérodrome. BKN014 à un terrain situé à 1 200 ft : base à 2 600 ft QNH.
x GAMET, AIRMET et certaines cartes utilisent l'AMSL. Lis la référence de chaque document.
x Les niveaux de vol sont utilisés sur les cartes TEMSI hautes et les SIGMET.
x Aucun nuage n'est codé par rapport à 1013 dans un METAR.
! Compare aussi directement avec ta DH, exprimée au-dessus du seuil ou du terrain, mais jamais avec une MDA sans conversion.
# m39
? 500 hPa représente environ la moitié de la masse de l'atmosphère. En ISA, cette pression se trouve à 5 574 m, soit 18 289 ft.
= P = 1013,25 × (1 − [[0,0065 × z|288,15]]) puissance 5,256. Avec z = 5 574 m, on trouve 500 hPa.
- 5,256 = [[g|0,0065 × r]]
x FL100 correspond à 700 hPa.
x FL300 correspond à 300 hPa.
x FL390 correspond à 200 hPa.
! Une carte 500 hPa donne des hauteurs de géopotentiel, pas des pressions. Une hauteur plus faible signale de l'air plus froid ou une dépression.
# m40
? L'air froid descendant des orages forme une goutte froide qui avance plus vite que le front et soulève l'air chaud et instable devant lui. La ligne se régénère d'elle-même.
? Favorisée par un fort cisaillement vertical et un air chaud et humide dans le secteur chaud, surtout au printemps et en été.
x Derrière un front chaud commence le secteur chaud, mais la position type est liée au front froid qui suit.
x La subsidence anticyclonique empêche la convection profonde.
x Un front stationnaire d'hiver manque d'énergie convective.
! Au passage : saut de vent, hausse brutale de pression, chute de température. Contourner en longueur est souvent impossible : attends ou déroute-toi avant.
# mc1
@ gradients
= Premier principe pour une particule sans échange de chaleur : cp × dT = −g × dz. Donc [[dT|dz]] = −[[g|cp]] = −[[9,81|1 005]] = −9,8 °C par km, soit 3 °C par 1 000 ft.
? Il est constant parce que g et cp varient très peu dans la troposphère. Il s'applique aussi à la descente d'un air saturé dès que les gouttes sont évaporées.
! Avec le point de rosée qui baisse de 0,5 °C par 1 000 ft, l'écart se ferme de 2,5 °C par 1 000 ft : c'est l'origine du calcul de la base des cumulus.
x C'est l'ordre de grandeur en air saturé, où la condensation rend de la chaleur.
x C'est le gradient de l'atmosphère standard, une moyenne et non un processus adiabatique.
x L'unité est fausse : 3 °C pour 1 000 ft font 1 °C pour 100 m.
# mc2
@ gradients
? La condensation rend environ 2,5 MJ par kg d'eau. Plus l'air est chaud, plus il condense de vapeur par mètre monté, et plus le gradient saturé est faible.
= SALR ≈ DALR − [[L|cp]] × [[Δq|Δz]]. À +20 °C : environ 1,3 °C par 1 000 ft. À 0 °C : 1,8. À −40 °C : 2,9.
! En ATPL, la valeur retenue est 1,8 °C par 1 000 ft ou 0,6 °C par 100 m. Un exercice peut donner une autre valeur : utilise la sienne.
x C'est la valeur en air sec, sans chaleur latente.
x 0,6 °C correspond à 100 m, pas à 1 000 ft.
x Aucune ascension adiabatique ne refroidit plus vite que l'air sec, à 3 °C.
# mc3
= 6,5 °C par km × 0,3048 km par 1 000 ft = 1,98 °C par 1 000 ft. Tropopause : [[11 000|0,3048]] = 36 090 ft.
? C'est une moyenne mondiale, placée entre le SALR et le DALR. L'atmosphère type est donc conditionnellement instable selon les critères de basses couches.
! Avec 2 °C, l'erreur au FL350 est de 0,7 °C, acceptable pour tous les calculs d'écart ISA.
x Au-dessus de 36 090 ft, la température reste constante à −56,5 °C jusqu'à 65 600 ft.
x C'est le gradient adiabatique sec.
x 6,5 °C se rapporte à 1 000 m.
# mc4
? Le découpage part du huitième de ciel. BKN commence à 5 oktas, donc plus de la moitié du ciel : c'est là que la couche devient un plafond.
- FEW 1 à 2, SCT 3 à 4, BKN 5 à 7, OVC 8
? Le plafond réglementaire se limite aux couches sous 20 000 ft. Une visibilité verticale VV joue le même rôle quand le ciel est invisible.
! SCT007 n'est pas un plafond, mais gêne la vue des repères. Les stations automatiques estiment les oktas par un télémètre à la verticale, donc avec un biais.
x SCT commence dès 3 octas, et BKN dès 5.
x 5 octas appartiennent à BKN. La différence compte : BKN crée un plafond, pas SCT.
x OVC désigne un ciel couvert, 8 octas, pas un ciel clair.
# mc5
@ geo
? Le vent est parallèle aux isobares parce que Coriolis, à droite du vent dans le nord, équilibre un gradient dirigé vers la gauche, donc vers la basse.
? Au sol, le frottement fait tourner la règle d'environ 30° sur terre : la basse est à gauche et légèrement en avant.
! En vol à FL constant : dérive à droite, vers une basse, altitude vraie en baisse. Dérive à gauche : l'inverse. Hémisphère sud : tout s'inverse.
x C'est la règle de l'hémisphère sud.
x Au nord, le vent tourne en sens antihoraire autour des basses pressions, qui restent donc à gauche.
x Le vent souffle à peu près le long des isobares, pas directement vers la dépression.
# mc6
? Même processus, seule la visibilité change. FG sous 1 000 m, BR de 1 000 à 5 000 m avec une humidité d'au moins 95 % environ. HZ désigne la brume sèche, faite de particules.
? Avec un spread nul et une visibilité de 1 200 m, le METAR indique BR : une légère baisse suffit à passer en FG.
! Descripteurs utiles : MIFG sous 2 m d'épaisseur, BCFG en bancs, PRFG couvrant une partie du terrain, FZFG à température négative.
x Les seuils réels sont 1 000 m et 5 000 m.
x Les deux sont des gouttelettes d'eau. La fumée est codée FU.
x Le code dépend de la visibilité, pas de l'heure.
# mc7
? Structure : intensité ou VC, descripteur, phénomène. FZ surfondu, SH averse, TS orage, puis RA, SN, DZ, GR.
- FZRA : la goutte gèle à l'impact, givrage sévère probable
- SHSN : neige d'averse, visibilité qui chute en quelques minutes
- VCTS : orage entendu ou détecté, mais pas sur le terrain
! VC ne prend pas d'intensité. TS seul signifie orage sans précipitation observée au terrain.
x FZ signifie que la pluie est surfondue et gèle au contact. VC signifie au voisinage.
x La chasse-neige élevée est BLSN. Un orage sur le terrain est codé TS sans VC.
x La bruine verglaçante est FZDZ. La cendre volcanique est VA.
# mc8
? Sous la base, l'air sec évapore l'eau. L'évaporation prélève 2,5 MJ par kg et refroidit l'air, qui devient plus dense et accélère vers le bas.
= Refroidissement ≈ [[L × Δq|cp]]. Évaporer 2 g d'eau par kg d'air le refroidit d'environ 5 °C, ce qui suffit à créer un fort rabattant.
! Base haute, spread supérieur à 15 °C au sol et virga : pense microrafale sèche, même sans écho radar marqué.
x De la pluie gelée en granules se code PL. Elle atteint le sol.
x C'est un tuba ou un nuage-mur.
x Une poussière soulevée signale le front de rafales au sol, elle ne tombe pas d'un nuage.
# mc9
? Le seuil de 60 kt vient de l'OMM. Le jet concentre le contraste thermique entre deux masses d'air.
- Dimensions : 1 000 NM ou plus de long, 100 à 200 NM de large, quelques milliers de pieds à 2 NM d'épaisseur, rapport largeur à épaisseur proche de 100 pour 1
- Front polaire : 300 hPa, vents de 100 à 200 kt, plus fort en hiver et plus au sud
- Subtropical : 200 hPa, 25 à 40° de latitude, plus stable
- Est tropical : 100 à 150 hPa, en été sur l'Inde et l'Afrique
! Position des isotachs serrées, côté froid : c'est là que tu cherches la CAT.
x Un tel vent est banal en altitude. L'OMM retient 30 m/s, soit environ 60 kt.
x Beaucoup de courants-jets dépassent 100 kt, mais le seuil est plus bas.
x Valeur fréquente au cœur d'un jet polaire en hiver, pas dans la définition.
# mc10
? L'instabilité doit exister sur une grande épaisseur, en général jusqu'à −20 °C ou plus froid, pour électriser le nuage. L'humidité fournit la chaleur latente. Le déclencheur porte l'air à son niveau de convection libre.
? Orage de masse d'air : chauffage, fin d'après-midi, cellules isolées. Orage frontal : n'importe quelle heure, en ligne, souvent noyé.
! Indices rapides : gradient fort, point de rosée au sol supérieur à 15 °C environ, inversion faible facile à percer.
x En air stable, la particule soulevée redescend : pas de développement vertical.
x La subsidence bloque la convection, et sans vapeur il n'y a ni nuage ni chaleur latente.
x Chacun peut aider, mais aucun n'est indispensable : un orage de masse d'air s'en passe.
# mc11
? Les gouttelettes gèlent instantanément et emprisonnent de l'air entre elles : d'où la couleur blanche et la fragilité.
? Dépôt qui pousse vers l'avant, sur les bords d'attaque et les sondes. Il déforme le profil et réduit surtout CLmax ; quelques millimètres rugueux suffisent à retirer 30 % de portance maximale.
! Conditions : nuage stratiforme, −10 à −20 °C le plus souvent. Mélange avec glace claire : « mixed ice », entre les deux.
x C'est le givre transparent, qui s'étale avant de geler.
x C'est la gelée blanche, sans gouttelettes.
x C'est la pluie verglaçante, la forme la plus dangereuse.
# mc12
? NSC est une information humaine ou prévue : pas de nuage sous 5 000 ft ou la MSA, pas de CB ni TCU, mais CAVOK n'est pas applicable, par exemple à cause de la visibilité.
? NCD signale simplement que le télémètre automatique n'a rien vu à la verticale. Une couche voisine ou haute peut exister.
! Dans un METAR AUTO, ///// ou ////// indique une donnée manquante. Vérifie avec TAF, satellite et terrains voisins.
x C'est NSC, une évaluation faite selon l'altitude et le type de nuage.
x L'absence de changement prévu se code NOSIG.
x Une donnée absente s'écrit avec des barres obliques.
# gm1
? La station est à une extrémité, la hampe part vers l'origine du vent. En hémisphère nord, les barbules sont dessinées du côté des basses pressions, donc à gauche quand on regarde dans le sens du vent.
- triangle 50 kt, barbule 10 kt, demi-barbule 5 kt
- valeur arrondie à 5 kt près, direction par rapport au nord vrai
? Les deux erreurs proposées sont l'inversion de 180° et l'oubli ou l'ajout d'une barbule.
! Repère le bout nu : c'est là où va le vent. Sur une carte en projection, mesure la direction par rapport au méridien local, pas au bord de la feuille.
# gm2
@ geo
? Le vent géostrophique suit les isobares. En hémisphère nord, il laisse la basse à gauche : rotation antihoraire autour d'une dépression, horaire autour d'un anticyclone.
? Méthode : place-toi au point X, dessine la tangente à l'isobare, choisis le sens qui met la basse à gauche. La réponse demandée est la direction d'où vient le vent, à l'opposé du déplacement.
! Hémisphère sud : sens inverses. Avec frottement sur terre, retire environ 30° à la direction dans le nord.
# gm3
? Les symboles sont posés du côté vers lequel le front se déplace. Le nom vient de l'air qui remplace l'autre : front froid, l'air froid gagne du terrain.
? Sur un front stationnaire, triangles et demi-cercles sont de part et d'autre, chacun pointant vers la masse d'air opposée. Sur une occlusion, ils sont alternés du même côté.
? Vitesse au sol : front froid proche du géostrophique perpendiculaire au front, front chaud environ deux tiers.
! Le piège est le sens de déplacement : lis le côté des symboles, pas la forme de la dépression.
# gm4
? La coupe se lit perpendiculairement aux fronts. Pente du front froid : environ 1:50 à 1:80. Front chaud : environ 1:150. D'où des nuages convectifs concentrés sur le premier et une grande nappe devant le second.
? Zone de pluie : 50 à 100 NM au front froid, 200 NM ou plus devant le front chaud. L'isotherme 0 °C est plus haute dans l'air chaud, donc coupée par la surface frontale.
! Pour la pluie verglaçante, cherche l'air froid au sol avec de l'air chaud positif au-dessus. Pour les Cb noyés, cherche un air chaud instable dans la nappe du front chaud.
# gm5
? L'aspect du nuage traduit le mouvement vertical : couche étendue pour un soulèvement lent, tours pour une forte convection, lentille pour une onde stationnaire.
- Étage supérieur, 16 500 à 45 000 ft aux latitudes moyennes : Ci, Cc, Cs, cristaux de glace
- Étage moyen, 6 500 à 23 000 ft : Ac, As
- Étage inférieur, sous 6 500 ft : St, Sc ; Ns, Cu et Cb traversent plusieurs étages
! Le lenticulaire ne bouge pas : l'air le traverse, se condense à l'amont et s'évapore à l'aval. Turbulence possible dessous, dans les rotors.
# gm6
? Deux familles à reconnaître. Le chevron, comme une bosse sur la route, est la turbulence. La cuvette traversée de traits verticaux est le givrage.
? Le nombre de traits donne la force. Chevron simple : modérée. Double : forte. Cuvette à deux traits : givrage modéré. À trois traits : fort.
- CB sur la carte : turbulence, givrage et grêle sont déjà compris, donc ils ne sont pas dessinés en plus.
- ISOL isolé, OCNL espacé, FRQ peu ou pas séparé, EMBD noyé, OBSC masqué.
- Trait festonné : zone de nuages. Tirets épais : zone de turbulence en air clair avec ses niveaux.
! Chevron = turbulence. Cuvette = givrage. Un trait de plus = un degré de plus.
# gm7
? Le plafond est la hauteur de la plus basse couche couvrant plus de la moitié du ciel, sous 20 000 ft. En oktas : BKN (5 à 7) ou OVC (8). FEW et SCT restent sous la moitié.
= Hauteur en ft = groupe de trois chiffres × 100. BKN014 : 14 × 100 = 1 400 ft au-dessus du terrain.
? Les groupes sont donnés par hauteur croissante, donc le premier BKN ou OVC rencontré est le plafond.
! VV001 compte comme un plafond de 100 ft pour la décision. N'oublie pas d'ajouter l'altitude du terrain pour obtenir une altitude QNH.
# gm8
? La RVR est ce que verrait un pilote sur l'axe : le calcul combine la transmission de l'air, la luminance de fond et l'intensité des feux de piste. Elle dépasse souvent la visibilité météo la nuit avec feux forts.
? Elle est transmise quand la visibilité ou la RVR est inférieure à 1 500 m. P : supérieure au maximum mesurable, M : inférieure au minimum.
? La tendance compare les deux moitiés de la période de 10 min : elle est signalée si l'écart atteint 100 m.
! Pour l'approche, la RVR de toucher commande. La visibilité dominante n'est utilisée qu'après conversion, si aucune RVR n'est disponible et si la procédure le permet.
# gm9
? Le groupe suit un ordre fixe : intensité ou proximité, descripteur, phénomène. On peut combiner trois phénomènes, le dominant en premier : +TSRAGR.
- intensité : − faible, rien modéré, + fort, seulement pour les précipitations, tempêtes et trombes
- PL granules de glace, SG neige en grains, GR grêle de 5 mm ou plus, GS grésil ou petite grêle
- BR brume, HZ brume sèche, FU fumée, VA cendres
! PL au sol indique de la pluie verglaçante au-dessus. Le signe d'intensité s'applique à la précipitation, pas à l'orage : +TSRA veut dire pluie forte sous orage.
# gm10
@ composantes
? Le vent est un vecteur. On le projette sur l'axe de piste et sur sa perpendiculaire.
= Dans le triangle rectangle, l'hypoténuse est la force V du vent. Le côté opposé à l'angle est le traversier, V × sin(θ), le côté adjacent est le vent de face, V × cos(θ).
- θ : angle entre vent et piste, dans la même référence de nord
! De tête, règle de l'horloge : 15° un quart, 30° une moitié, 45° trois quarts, 60° et plus la totalité. Elle est prudente à 45 et 60°. Compare la rafale, pas le vent moyen, à ta limite si ton manuel le demande.
# gm11
? L'écart ISA mesure de combien l'air réel est plus chaud ou plus froid que l'atmosphère type au même niveau de pression. C'est l'entrée des tableaux de performance et des corrections altimétriques.
= ISA(FL) = 15 − 1,98 × [[FL|10]], valable jusqu'au FL360. Écart = OAT − ISA.
- OAT : température statique, SAT, et non la TAT lue à grande vitesse
! Au-dessus du FL360, ISA = −56,5 °C. Attention au signe : −40 − (−45) = +5, donc ISA+5.
# gm12
@ froid
? L'altimètre convertit une pression en hauteur avec une colonne d'air ISA. Si la colonne réelle est plus froide, elle est plus dense et la même différence de pression occupe moins de hauteur.
= Loi hypsométrique : Δz = [[r × Tm|g]] × ln([[P1|P2]]). À pressions égales, [[hauteur vraie|hauteur indiquée]] = [[Tm réelle|Tm ISA]]. 10 K sur 250 à 288 K font 3,5 à 4 %.
- Tm : température moyenne de la colonne, en kelvins
? La correction porte sur la hauteur au-dessus de la station qui donne le QNH. Ici elle est au niveau de la mer, donc toute l'altitude est concernée.
! Station en altitude : corrige seulement la part au-dessus d'elle. C'est la base des corrections de température froide sur les minima.
# gm13
@ gradients
? Une particule chauffée au sol monte en refroidissant à 3 °C par 1 000 ft. Son point de rosée baisse aussi, parce que la pression totale, donc la pression de vapeur, diminue. La condensation commence quand les deux se rejoignent.
= DALR 3 °C − gradient du point de rosée 0,5 °C = 2,5 °C par 1 000 ft. Hauteur = [[T − Td|2,5]] × 1 000 = 400 × (T − Td). En mètres, 125 × (T − Td).
- T, Td : température et point de rosée au sol, sous abri
! Valable pour la convection à partir du sol, pas pour des stratus ou une couche advectée. Certains cours prennent 122 m par degré : même origine.
# gm14
? On suppose une décroissance linéaire depuis le terrain. L'isotherme 0 °C est la limite basse du givrage en nuage et de la fusion de la neige.
= Hauteur = [[T|gradient]] × 1 000. Avec 2 °C par 1 000 ft, chaque degré vaut 500 ft. On ajoute l'altitude du terrain, car T est mesurée à ce niveau.
! En présence d'inversion, il peut y avoir plusieurs isothermes 0 °C : c'est la situation de la pluie verglaçante. Dans un nuage, utilise plutôt 1,8 °C par 1 000 ft.
`);
