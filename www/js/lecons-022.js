ATPL.lesson(String.raw`
# i01
@ pitot
? L'anémomètre ne mesure pas une vitesse. Il mesure la différence entre la pression totale Pt, prise face au vent, et la pression statique Ps. Si le tube est bouché des deux côtés, l'air enfermé garde la pression Pt du moment du blocage.
? En montant, la pression extérieure Ps diminue. La capsule voit donc Pt (figée) moins Ps (qui baisse) : la différence grandit, et l'aiguille monte alors que ta vitesse n'a pas changé. L'instrument se comporte comme un altimètre.
= Bernoulli : Pt = Ps + ½ρV². La partie ½ρV² est la pression dynamique. L'instrument est gradué en supposant ρ = 1,225 kg/m³, la densité au niveau de la mer.
x C'est ce qui se passe en descente : Ps augmente, donc l'écart avec la Pt figée diminue.
x Il indiquerait zéro si seule l'entrée était bouchée et le drain ouvert : Pt tomberait alors à Ps.
x Pour rester juste, il faudrait que Pt suive l'altitude et la vitesse, ce que le bouchon empêche.
! Pitot bouché : monte, il surestime. Descend, il sous-estime. Le piège est de cabrer en croyant accélérer, jusqu'au décrochage. Tiens assiette et puissance connues.
# i02
@ pitot
? Cette fois, c'est la statique qui est figée, à la valeur du FL100. En descendant, la pression réelle augmente, donc Pt augmente avec elle, même à vitesse constante. La capsule compare cette Pt à une Ps restée trop faible.
? Le résultat Pt − Ps est trop grand : l'anémomètre surestime.
= Vraie mesure : ½ρV² = Pt − Ps réelle. Mesure faussée : Pt − Ps du FL100. L'erreur est l'écart entre les deux statiques, et elle grandit à chaque pied perdu.
x Il sous-estime en montée au-dessus du niveau du blocage, car la statique piégée est alors trop forte.
x Il n'est juste qu'au niveau exact où la prise s'est bouchée.
x Il ne se fige pas : Pt arrive encore, donc l'aiguille bouge. C'est l'altimètre qui se fige.
! Statique bouchée : l'effet est l'inverse du pitot bouché. Ouvre la statique de secours si l'avion en a une.
# i03
? Altimètre et variomètre ne reçoivent que la pression statique. L'altimètre mesure sa valeur, le variomètre sa vitesse de variation. Si la pression n'arrive plus, l'altimètre garde la dernière altitude.
? Dans le variomètre, la capsule est reliée directement à la statique et le boîtier l'est par une fuite calibrée. Pression constante : après quelques secondes, les deux côtés s'égalisent et l'aiguille revient à zéro.
x Le variomètre a besoin d'une pression qui change. Ici elle ne change plus, donc aucune montée n'est indiquée.
x L'altimètre ne peut pas continuer à monter sans nouvelle pression à mesurer.
x Rien ne crée une hausse de pression dans le circuit, donc aucune descente n'est indiquée.
! Un altimètre immobile avec un variomètre à zéro en pleine montée, c'est la signature d'une statique bouchée.
# i04
? La CAS représente la pression dynamique ½ρV². La garder constante en montant, où ρ diminue, oblige la vitesse vraie V à augmenter.
? La vitesse du son dépend seulement de la température. Elle baisse avec le froid. Le Mach a donc deux raisons d'augmenter : la TAS monte et la vitesse du son descend.
= Approximativement TAS = [[EAS|√σ]], avec σ = [[ρ|ρ0]], le rapport entre la densité locale et celle du niveau de la mer. Et Mach = [[TAS|vitesse du son]].
x Le Mach ne peut pas baisser : son numérateur monte et son dénominateur descend.
x La TAS ne peut pas baisser à CAS constante quand la densité diminue.
x Elles ne seraient constantes que si densité et température ne changeaient pas.
! Pour les courbes : à CAS constante, TAS et Mach montent. C'est pourquoi on bascule vers un Mach constant à l'altitude de conjonction, avant d'atteindre MMO.
# i05
? À Mach constant, TAS = Mach × vitesse du son. En montant dans la troposphère, l'air refroidit, la vitesse du son baisse, donc la TAS baisse.
? La CAS baisse encore plus vite, car en plus de la TAS qui diminue, la densité diminue aussi, donc la pression dynamique chute.
= Vitesse du son en kt = 38,95 × √T, avec T en kelvins. La pression dynamique s'écrit aussi ½ρV² = 0,7 × Ps × M². À Mach constant, elle suit donc la pression statique, qui baisse en montée.
x La TAS suit la vitesse du son, qui diminue. Elle ne peut pas augmenter.
x La CAS suit la pression statique à Mach constant : elle diminue en montée.
x La TAS n'est constante qu'au-dessus de la tropopause ISA, où la température est constante. La CAS y baisse encore.
! Montée à Mach constant : CAS et TAS baissent. Descente à Mach constant : la CAS augmente, attention à VMO.
# i06
@ froid
? L'altimètre mesure une pression, puis la convertit en altitude avec une atmosphère standard. L'air froid est plus dense : la pression y diminue plus vite quand on monte. Une même pression se trouve donc plus bas que dans l'air chaud.
? En gardant la même indication, tu suis la même surface de pression, et cette surface s'abaisse vers l'air froid.
= Équation hydrostatique : l'épaisseur d'une couche entre deux pressions est proportionnelle à sa température absolue. 10 K sur environ 260 K font à peu près 4 %. D'où la règle : 4 % de la hauteur par 10 °C d'écart à l'ISA.
x Elle augmenterait en allant vers l'air chaud, où les couches sont plus épaisses.
x Le QNH corrige la pression au niveau de la mer, pas la température de la colonne d'air.
x L'effet concerne toute colonne d'air, surtout dans la troposphère où tu passes au-dessus du relief.
! Du chaud vers le froid, ou de la haute vers la basse pression, tu es plus bas que tu ne crois.
# i07
? Quand l'air s'arrête dans le pitot, il se comprime. À grande vitesse, il est assez comprimé pour que Pt − Ps dépasse la simple valeur ½ρV². L'anémomètre lit donc trop. L'EAS retire cet excès.
= Développement : Pt − Ps = ½ρV² × (1 + [[M²|4]] + …). À Mach 0,2, l'excès de pression est de 1 %. À Mach 0,8, il dépasse 16 %.
- IAS : lue sur l'instrument
- CAS : IAS corrigée des erreurs d'instrument et de position
- EAS : CAS corrigée de la compressibilité
- TAS : EAS corrigée de la densité
x L'erreur de position est corrigée entre IAS et CAS.
x L'erreur instrumentale l'est aussi entre IAS et CAS.
x La densité intervient à la dernière étape, entre EAS et TAS.
! Ordre des corrections : ICE-T, pour IAS, CAS, EAS, TAS. La correction de compressibilité devient sensible au-dessus d'environ 200 à 300 kt et du FL100.
# i08
? Le Mach compare ta vitesse à celle du son. Les deux dépendent de la température, et cet effet s'élimine quand on fait le rapport. Il reste seulement deux pressions.
= Pression dynamique : ½ρV². Vitesse du son : a² = [[γ × Ps|ρ]]. En remplaçant, [[½ρV²|Ps]] = [[γ|2]] × M². Le rapport de pression ne dépend que du Mach.
- γ : rapport des chaleurs spécifiques de l'air, 1,4
- a : vitesse du son locale
x La pression dynamique seule donne la CAS. Une même CAS correspond à des Mach différents selon l'altitude.
x La température n'est pas nécessaire. Elle le devient seulement pour passer du Mach à la TAS.
x Cette différence n'est pas une grandeur mesurable directement et ne donne pas le Mach.
! Le machmètre contient un anémomètre et une capsule altimétrique : l'un donne Pt − Ps, l'autre Ps. Il souffre des erreurs de position et de blocage, pas de la température.
# i09
? L'air qui s'arrête sur la sonde perd son énergie de vitesse. Cette énergie devient de la chaleur : la sonde mesure plus chaud que l'air au repos. Plus tu vas vite, plus l'écart, appelé ram rise, est grand.
= Conservation de l'énergie : cp × TAT = cp × SAT + ½V². En écrivant V avec le Mach, on obtient TAT = SAT × (1 + 0,2 × M²).
- cp : chaleur nécessaire pour réchauffer 1 kg d'air de 1 K
- 0,2 : vaut [[γ − 1|2]] avec γ = 1,4
x Il n'y a pas de détente devant la sonde : l'air y est comprimé, donc réchauffé.
x Le réchauffage empêche le givre. L'échauffement dû à la vitesse existe avec ou sans lui.
x L'effet vient de la vitesse, pas de l'eau. En nuage, l'eau aurait plutôt tendance à refroidir la sonde.
! À Mach 0,8 et −50 °C, l'écart est d'environ 29 °C. On travaille en kelvins dans la formule.
# i10
? Un variomètre classique attend qu'une différence de pression se forme à travers une petite fuite. Cela prend 6 à 9 secondes. Au début d'une montée, il indique donc trop peu.
? Les accéléromètres sont de petits pistons. Au moment où l'avion accélère vers le haut, l'inertie les fait bouger et ils créent tout de suite une fausse différence de pression, dans le bon sens. Leur effet disparaît quand la vraie différence est établie.
x La température modifie peu la mesure et d'autres dispositifs la compensent.
x L'erreur de position vient de l'emplacement de la prise statique, qu'aucun piston interne ne corrige.
x Sans pression statique, le variomètre reste à zéro, avec ou sans accéléromètre.
! Défaut de l'IVSI : l'accélération d'un virage serré peut donner une indication fausse à l'entrée et à la sortie.
# i11
? L'ADC reçoit trois données : Pt, Ps et TAT. Avec les deux pressions, il calcule l'altitude (Ps), la CAS (Pt − Ps) et le Mach (leur rapport). Pour la TAS, il lui faut en plus la vitesse du son, donc la température.
= SAT = [[TAT|1 + 0,2 × M²]], puis vitesse du son = 38,95 × √SAT, puis TAS = Mach × vitesse du son. Sans TAT, la première étape est impossible.
x La CAS ne demande que Pt et Ps.
x L'altitude pression ne demande que Ps.
x Le Mach est un rapport de pressions, sans température.
! TAS et SAT sont les victimes d'une panne de sonde de température. Le vent calculé est faux aussi, puisqu'il utilise la TAS.
# i12
? Le champ terrestre plonge vers le sol dans l'hémisphère nord. Pour rester presque horizontal, l'aimant du compas a son centre de gravité un peu décalé du côté de l'équateur.
? En virage, la force centrifuge et l'inclinaison agissent sur ce décalage et font tourner la rose. En passant par le nord, elle tourne dans le même sens que l'avion : le compas prend du retard. Tu dois sortir avant qu'il affiche le cap voulu.
= Règle de la FAA pour une sortie au nord : 15° + la moitié de la latitude, soit 37° à 45° de latitude. L'écart diminue en s'éloignant du nord et s'annule vers l'est et l'ouest. À 030°, il reste une vingtaine à une trentaine de degrés : 010° est la seule proposition cohérente.
x Au cap compas 030°, l'avion a déjà dépassé 030° à cause du retard.
x Attendre 050° aggrave l'erreur. C'est la correction qu'on ferait en passant par le sud.
x Même erreur, encore plus grande.
! UNOS : Undershoot North, Overshoot South. Tout s'inverse dans l'hémisphère sud. Le conservateur de cap évite ce problème.
# i13
? Le centre de gravité de l'aimant est décalé vers l'équateur par rapport à son pivot. Quand l'avion accélère, cette masse reste en arrière par inertie et fait tourner la rose.
? Au cap ouest ou est, le décalage est de côté par rapport à la marche : le couple est maximal, et l'indication tourne vers le nord. Au cap nord ou sud, le décalage est dans l'axe : pas de rotation.
x Vers le sud, ce serait en ralentissant.
x L'indication n'est stable que si la vitesse est constante, ou aux caps nord et sud.
x L'avion est déjà au cap ouest. L'erreur va toujours vers le nord ou le sud.
! ANDS : Accelerate North, Decelerate South. Lis le compas ailes horizontales, à vitesse stable.
# i14
? La vanne de flux est faite de trois branches de métal qui canalisent le champ terrestre, avec des bobines. Selon le cap, chaque branche reçoit une part différente du champ, et les tensions des bobines donnent le cap.
? Elle est suspendue pour rester horizontale : elle mesure donc la partie horizontale du champ.
= Composante horizontale H = champ total × cos(inclinaison magnétique). À l'équateur magnétique, l'inclinaison est nulle et H est maximal. Près des pôles, elle approche 90° et H devient presque nul.
x La composante verticale ne donne aucune direction. Si la vanne la capte, en virage par exemple, c'est une erreur.
x Le taux de virage est mesuré par un gyroscope.
x Elle sent le nord magnétique. Le nord vrai demande la déclinaison ou une centrale inertielle.
! La vanne donne la référence à long terme, le gyro la stabilité à court terme. On l'installe en bout d'aile, loin des perturbations.
# i15
@ gyro
? Le gyro garde une direction fixe dans l'espace. La Terre, elle, tourne sous l'avion et le nord local change de direction. Vu du cockpit, c'est le gyro qui semble dériver.
? Dans l'hémisphère nord, le sol tourne vers la gauche, vu d'en haut. Le gyro, lui, ne tourne pas, donc le cap affiché diminue.
= La Terre tourne de 360° en 24 h, soit 15° par heure. Seule la part de cette rotation autour de la verticale du lieu compte pour un cap. C'est la projection sur la verticale : 15 × sin(latitude).
- Pôle, sin 90° = 1 : 15° par heure
- 30°, sin 30° = 0,5 : 7,5° par heure
- Équateur, sin 0° = 0 : aucune dérive
x Le sens est inverse : elle augmente dans l'hémisphère sud.
x 13° correspond à 15 × cos(30°). Le cosinus donne la part horizontale, qui fait basculer un horizon, pas un cap.
x Elle ne serait inchangée qu'à l'équateur, ou avec un gyro corrigé pour la latitude.
! On corrige avec un écrou de latitude, juste pour une seule latitude. Recale le conservateur de cap toutes les 10 à 15 minutes.
# i16
? Un gyroscope ne détecte pas un mouvement autour de son propre axe de rotation. Pour mesurer tangage et roulis, son axe doit être perpendiculaire à ces deux mouvements, donc vertical.
? Il lui faut deux cadres mobiles, un pour chaque mouvement : ce sont les deux degrés de liberté. Le rotor lui-même n'est pas compté.
- Conservateur de cap : axe horizontal, 2 degrés de liberté
- Horizon artificiel : axe vertical, 2 degrés de liberté
- Indicateur de taux : axe horizontal transversal, 1 degré de liberté
x C'est la description de l'indicateur de taux de virage.
x Avec un seul degré de liberté, il ne mesurerait qu'un des deux mouvements.
x C'est la description du conservateur de cap.
! Demande-toi quel mouvement on mesure : l'axe du gyro doit être perpendiculaire à ce mouvement.
# i17
@ virage
? À taux constant, tourner plus vite sur sa trajectoire demande plus de force vers le centre du virage. Cette force est la part horizontale de la portance, qu'on augmente en inclinant davantage.
= Vertical : L cos φ = mg. Horizontal : L sin φ = m × V × ω. En divisant l'un par l'autre, la masse et la portance disparaissent : tan φ = [[V × ω|g]].
- V : TAS en m/s
- ω : taux de virage en radians par seconde. 3° par seconde font 0,052
- g : 9,81 m/s²
= La règle [[TAS|10]] + 7 est une droite qui approche cette courbe. À 100 kt : 17° par la règle, 15,4° en exact. À 150 kt : 22° dans les deux cas.
x Moins d'inclinaison donnerait un taux plus faible.
x À inclinaison constante, le taux diminue quand la vitesse augmente.
x La relation est toujours croissante, sans retournement.
! La masse n'intervient pas : un léger et un lourd à la même TAS s'inclinent pareil pour le même taux.
# i18
? Dans un gyrolaser, deux faisceaux parcourent un triangle en sens opposés. Quand l'appareil tourne, un trajet s'allonge et l'autre se raccourcit : les fréquences diffèrent, et cet écart donne la rotation.
? À très faible rotation, l'écart est minuscule. Un peu de lumière réfléchie par les miroirs suffit à forcer les deux faisceaux sur la même fréquence : le gyro indique zéro alors qu'il tourne. En le faisant vibrer, on l'empêche de rester dans cette zone.
= Effet Sagnac : écart de fréquence = [[4 × A × ω|λ × p]].
- A : surface entourée par les faisceaux
- p : longueur du trajet
- λ : longueur d'onde du laser
- ω : vitesse de rotation
x Aucun refroidissement n'est fait par vibration.
x L'effet Coriolis est corrigé par le calculateur.
x Une centrale strapdown est fixée à l'avion : il n'y a pas de plateforme à aligner mécaniquement.
! Un gyrolaser n'a pas de rotor : presque pas de temps de démarrage, pas de précession mécanique, mais le lock-in à traiter.
# i19
? Pendant l'alignement, les accéléromètres trouvent la verticale grâce à la gravité. Les gyros mesurent alors la rotation de la Terre. La direction de cette rotation donne le nord vrai.
? La latitude se déduit de l'inclinaison de l'axe terrestre par rapport à l'horizon local. Mais la Terre est identique le long d'un parallèle : rien ne distingue une longitude d'une autre.
= Part horizontale de la rotation : 15 × cos(latitude). Part verticale : 15 × sin(latitude). Leur rapport donne la latitude.
x La latitude est trouvable, pas la longitude. C'est pourquoi l'équipage entre la position.
x La déclinaison vient d'une base de données. La longitude n'est pas mesurable ainsi.
x C'est justement la seule grandeur que la rotation terrestre ne peut pas donner.
! L'IRS compare la latitude calculée à celle que tu as entrée. Une erreur de longitude, elle, peut passer inaperçue. L'avion doit rester immobile, et l'alignement est plus long aux hautes latitudes.
# i20
? Une centrale corrige sans cesse sa verticale pour suivre la courbure de la Terre. Si elle est un peu fausse, elle prend une part de la gravité pour une accélération, corrige trop, puis revient. Elle oscille comme un pendule.
= Schuler a montré que le pendule qui reste vertical malgré les accélérations aurait la longueur du rayon terrestre. Période T = 2π × √([[R|g]]), avec R = 6 371 km et g = 9,81 m/s² : environ 5 060 s, soit 84,4 minutes.
x 24 heures est la période liée à la rotation de la Terre, une autre oscillation plus lente.
x Aucune oscillation principale n'a cette période.
x 42 secondes est trop court. 42 minutes est la moitié de la période de Schuler.
! Erreur de verticale ou de vitesse : bornée, elle oscille. Dérive des gyros : l'erreur de position grandit avec le temps, de l'ordre de 1 NM par heure.
# i21
? Un accéléromètre mesure une variation de vitesse. En additionnant toutes ces variations, on retrouve la vitesse. En additionnant toutes les vitesses, on retrouve la distance.
= Vitesse = ∫ a dt. Distance = ∫ V dt. À accélération constante, cela donne V = a × t et d = ½ × a × t².
- a : accélération, après retrait de la gravité et de l'effet Coriolis
- t : temps depuis l'alignement
x Dériver une accélération donne sa variation, sans intérêt pour la position.
x Une seule intégration s'arrête à la vitesse.
x Le système n'utilise ni l'air ni le vent. C'est même lui qui permet de calculer le vent.
! Le carré du temps explique la dérive : une petite erreur constante donne une distance fausse qui grandit vite.
# i22
? Un pilote automatique est organisé en deux étages. L'étage externe décide où aller et transforme un écart de route ou d'altitude en assiette demandée. L'étage interne met l'avion à cette assiette et l'y maintient.
? L'interne réagit très vite, à partir des gyros. L'externe réagit plus lentement, à partir des moyens de navigation et des données air.
x Suivre un VOR ou un localizer est un guidage, donc boucle externe.
x Tenir une altitude est aussi un guidage : il transforme un écart d'altitude en assiette.
x Suivre la route FMS relève de la boucle externe.
! Interne : attitude, stabilisation. Externe : trajectoire, guidage.
# i23
? Le directeur de vol calcule l'assiette nécessaire pour rejoindre ou tenir la trajectoire, puis montre l'écart avec ton assiette actuelle. Barre au-dessus : l'assiette demandée est plus cabrée.
? Quand la barre est centrée, tu as l'assiette demandée. Tu peux encore être loin de l'axe, mais tu y vas correctement.
x Piquer éloignerait encore l'avion de l'assiette demandée.
x La barre horizontale commande le tangage. La poussée est gérée à part.
x Le directeur de vol sert justement quand tu pilotes à la main.
! Suis les barres, et compare toujours avec les données brutes : une barre centrée ne prouve pas que le bon mode est actif. Lis le FMA.
# i24
? Un système fail-operational a assez d'éléments en double ou en triple pour perdre une partie et continuer. Sous l'alert height, l'atterrissage est proche : terminer automatiquement est plus sûr qu'une reprise en main soudaine.
? L'alert height est une hauteur radiosonde propre à l'avion : au moins 100 ft et normalement pas plus de 300 ft selon la CS-AWO, souvent 100 ou 200 ft. Au-dessus, on se pose la question d'arrêter ou de changer de minima. En dessous, on continue sauf alarme indiquant la perte de l'atterrissage automatique.
x La remise de gaz n'est pas obligatoire, puisque le système restant suffit.
x Cette réponse décrit un système fail-passive : pas d'écart, mais le pilote doit reprendre.
x Les autres fonctions continuent aussi, c'est le principe de la redondance.
! Fail-passive : la panne est sans danger immédiat, mais l'automatisme s'arrête. Fail-operational : il continue.
# i25
? Sur une aile en flèche, un petit lacet donne plus de portance à l'aile qui avance, donc du roulis. La dérive ramène le nez, dépasse, et le mouvement repart dans l'autre sens. C'est le roulis hollandais.
? Un gyro détecte la vitesse de lacet et braque la direction dans le sens opposé, avant que l'oscillation grandisse. Un filtre laisse passer les virages normaux, plus lents.
x Le vent traversier demande une action continue, alors que l'amortisseur ne traite que des oscillations.
x La divergence en spirale est lente et se corrige avec les ailerons.
x La compensation après panne moteur est un effort constant, réglé par le trim de direction.
! Haute altitude et flèche : amortissement naturel faible. Une panne de yaw damper peut limiter l'altitude ou la vitesse.
# i26
? En transsonique, des ondes de choc se forment et reculent sur l'aile. La portance se concentre plus en arrière : le centre de poussée recule et l'avion pique. En piquant, il accélère, et le phénomène s'aggrave.
? Le Mach trim détecte le Mach et cabre automatiquement le plan horizontal, pour qu'il faille toujours pousser pour accélérer. La stabilité en vitesse est conservée.
x Un transfert de carburant est lent et se traite par la compensation normale.
x L'effort en fonction du facteur de charge est géré par d'autres dispositifs, comme le bobweight ou les lois de commandes.
x Le lacet inverse est un effet d'aileron, sans rapport avec le Mach.
! Panne de Mach trim : la limite de Mach est réduite, car la tendance à piquer n'est plus compensée.
# i27
? Un avion a deux commandes principales, la poussée et l'assiette, et deux objectifs, la vitesse et la pente. Si la poussée est fixée au maximum de montée, la seule façon de régler la vitesse est l'assiette.
? Trop vite : le système cabre, et l'avion monte mieux. Trop lent : il pique. Le taux de montée est donc le résultat, pas la consigne.
x Les manettes sont calées sur la poussée de montée et ne corrigent pas la vitesse.
x Le trim suit la profondeur pour annuler l'effort. Il ne pilote pas la vitesse seul.
x C'est le mode V/S : l'assiette tient le vario et la poussée tient la vitesse.
! Un seul système tient la vitesse à la fois. Danger du mode V/S : un vario trop fort en altitude peut faire chuter la vitesse.
# i28
? Le GPWS compare la hauteur radiosonde à d'autres paramètres. Le mode 5 utilise le signal glide : si l'avion descend trop sous le plan alors qu'il est proche du sol, il annonce « Glide slope ».
- Mode 1 : taux de descente excessif
- Mode 2 : rapprochement rapide du relief
- Mode 3 : perte d'altitude après décollage ou remise de gaz
- Mode 4 : trop près du sol sans la bonne configuration
- Mode 5 : trop bas sous le glide
x C'est le mode 1, « Sink rate ».
x C'est le mode 3, « Don't sink ».
x C'est le mode 2, « Terrain, terrain ».
! Ordre logique d'un vol : je descends trop, le sol monte, je m'enfonce au départ, je suis mal configuré, je suis sous le plan.
# i29
? Le radioaltimètre du GPWS regarde vers le bas. Face à une falaise, il ne voit le danger qu'au dernier moment. Le TAWS connaît la position de l'avion et compare sa trajectoire future à une carte du relief.
? La « caution » arrive typiquement 40 à 60 s avant le conflit et le « warning » environ 30 s avant, contre quelques secondes parfois avec le GPWS seul.
x Le radar météo ne sert pas à cette fonction. Il est réglé pour les gouttes d'eau.
x Aucun radioaltimètre ne vise l'avant.
x Le TAWS est entièrement à bord, sans radar au sol.
! Sa qualité dépend de la position et de la base. Position fausse ou obstacle récent absent : pas d'alerte fiable.
# i30
? Le TCAS interroge les transpondeurs voisins. Le temps de réponse donne la distance. L'altitude, elle, doit être envoyée par l'intrus. Une RA est un ordre de monter ou descendre : sans altitude, le calcul est impossible.
? Avec un Mode A seul, le TCAS sait qu'un avion est proche, mais pas à quel niveau. Il ne peut donner qu'une alerte de trafic.
x Le Mode A n'envoie qu'un code, sans altitude.
x Transpondeur coupé : aucune réponse, l'avion est invisible.
x En standby, le transpondeur ne répond pas non plus.
! Mode S ou C : TA et RA. Mode A : TA seulement. Rien : aucune alerte. Garder l'œil dehors reste indispensable.
# i31
? Les deux TCAS se parlent par Mode S et choisissent des ordres opposés : l'un monte, l'autre descend. Si un seul pilote suit l'ATC, les deux peuvent partir dans la même direction. C'est ce qui s'est produit à Überlingen en 2002.
? Le TCAS a aussi des données plus fraîches que l'écran du contrôleur. Dès l'annonce « TCAS RA », le contrôleur n'est plus responsable de la séparation des avions concernés.
x Suivre l'ATC annule la coordination entre les deux avions.
x Attendre supprime la marge : la RA arrive souvent moins de 30 secondes avant le croisement.
x Le TCAS II ne donne pas d'ordre en virage, et la position horizontale affichée est peu précise.
! Débraye, suis l'ordre avec souplesse, annonce « TCAS RA », puis « Clear of conflict » et reviens à la clairance.
# i32
? L'appareil sert près du sol : approche, arrondi automatique, GPWS. Plus haut, l'information n'est pas utile et demanderait plus de puissance.
= Il émet une onde dont la fréquence varie régulièrement. Pendant le trajet aller et retour, la fréquence émise a changé. L'écart entre onde émise et onde reçue est proportionnel au temps, donc à la hauteur : h = [[c × t|2]].
- c : vitesse de la lumière
- t : durée aller et retour
- 2 : l'onde parcourt la hauteur deux fois
x Au-dessus de 2 500 ft, l'affichage disparaît sur les appareils civils courants.
x En croisière, c'est l'altimètre barométrique qui sert.
x Il est autonome et n'a aucun lien avec le récepteur ILS.
! Il mesure la hauteur au-dessus du sol sous l'avion, et non au-dessus de la piste : une vallée avant le seuil fausse la lecture.
# i33
? Le calculateur mesure l'accélération actuelle et la prolonge de 10 secondes. La pointe de la flèche se place sur la vitesse que tu auras si rien ne change.
= Vitesse prévue = vitesse actuelle + accélération × 10 s. Exemple : si tu gagnes 2 kt par seconde, la flèche mesure 20 kt.
x La TAS est affichée ailleurs, en chiffres.
x La composante de vent est souvent sur le ND.
x La vitesse sélectionnée est un repère séparé, un bug, sur la bande.
! Très utile à la mise en palier ou en cisaillement : tu corriges la poussée avant que la vitesse soit fausse.
# i34
? Les couleurs classent l'urgence, pour que l'équipage réagisse dans le bon ordre sans lire. Le rouge est réservé aux situations qui demandent une action immédiate, comme un feu.
- Rouge : alarme, agir tout de suite
- Ambre : attention, en prendre connaissance tout de suite, agir ensuite
- Vert, blanc, cyan : états normaux, informations, sélections
x L'ambre signale une précaution, avec un délai avant l'action.
x Le cyan est utilisé pour des valeurs sélectionnées ou des actions à faire, selon le constructeur.
x Le vert indique un fonctionnement normal.
! Rouge : j'agis. Ambre : je sais, puis j'agis.
# i35
? L'enregistreur doit couvrir tout ce qui peut aider une enquête, y compris un accident au roulage. Il ne doit pas dépendre d'un oubli : le démarrage est automatique.
? Il s'arrête automatiquement quand l'avion ne peut plus se déplacer par ses propres moyens.
x Au décollage, il manquerait le roulage et la course au sol.
x Une action manuelle pourrait être oubliée.
x À la rentrée du train, le début du vol serait déjà perdu.
! Le CVR suit une logique proche, et commence si possible dès les vérifications avant la mise en route.
# i36
? Un réacteur pousse parce qu'il rejette l'air avec plus d'énergie qu'à l'entrée. Comparer la pression totale à la sortie et à l'entrée donne une image directe de ce gain, donc de la poussée.
= EPR = [[pression totale après turbine|pression totale à l'entrée du compresseur]]. Un EPR de 1 veut dire aucun gain, donc pratiquement pas de poussée.
x Ce rapport décrit la chambre de combustion, où la pression change peu.
x Il décrirait la prise d'air, pas le moteur.
x Ces deux flux sont séparés et leur rapport ne représente pas la poussée totale.
! Une sonde d'entrée givrée mesure une pression trop faible : l'EPR affiché est trop élevé et la poussée réelle trop faible. Vérifie avec N1.
# i37
? Deux fils de métaux différents soudés à un bout créent une petite tension quand la soudure est plus chaude que l'autre extrémité. C'est l'effet Seebeck. Pas besoin d'alimentation, et les métaux résistent aux gaz très chauds.
= Tension ≈ S × (T chaude − T froide).
- S : coefficient propre au couple de métaux, par exemple chromel et alumel
- T froide : température de référence, à connaître ou compenser
x Pour l'air extérieur, on utilise plutôt une résistance dont la valeur change avec la température.
x Une pression se mesure par capsule, tube de Bourdon ou capteur piézoélectrique.
x Le carburant se mesure par flotteur ou par capacité électrique.
! On place plusieurs sondes en parallèle pour avoir une moyenne : si l'une casse, l'indication reste presque bonne.
# i38
? Les balises, procédures et espaces changent partout. Pour que tout le monde change en même temps, les États publient selon un calendrier mondial, le cycle AIRAC, tous les 28 jours. La base du FMS suit ce rythme.
? L'appareil garde souvent deux bases, la courante et la suivante, pour passer de l'une à l'autre le jour voulu.
x Sept jours serait trop court pour préparer, vérifier et charger les données.
x 56 jours est le cycle de certaines cartes, soit deux cycles AIRAC.
x Un an laisserait trop de changements non pris en compte.
! Avant le vol, vérifie la date de validité et compare la procédure chargée à la carte.
# i39
? Le principe est la simplicité : un équipement parle sur deux fils torsadés, les autres écoutent. Aucun conflit de parole n'est possible, et une panne reste localisée.
? Si le récepteur doit répondre, on installe un second bus dans l'autre sens.
x Un bus partagé dans les deux sens correspond à d'autres normes, comme ARINC 629.
x ARINC 429 utilise une paire de fils électriques, pas une fibre.
x Les données sont numériques, envoyées par mots de 32 bits.
! Un émetteur, jusqu'à 20 récepteurs, 12,5 ou 100 kilobits par seconde.
# i40
? À la voix, les fréquences saturent, les accents gênent et un indicatif peut être confondu. CPDLC envoie la clairance écrite à un seul avion, qui répond par WILCO, UNABLE ou STANDBY.
? Le délai est plus long qu'à la voix : on ne l'utilise pas pour une situation urgente.
x Aucune reconnaissance vocale : les messages sont écrits et normalisés.
x Les données de vol restent dans l'enregistreur.
x L'échange se fait avec le contrôle, pas entre avions.
! En cas de doute ou d'urgence, reviens à la voix. L'indicatif du plan de vol doit être exact pour la connexion.
# ic1
? L'air arrêté sur la sonde transforme son énergie de vitesse en chaleur. La formule relie la température mesurée à celle de l'air au repos.
= cp × TAT = cp × SAT + ½V². Avec V = M × a, a² = γ × r × T et cp = [[γ × r|γ − 1]], on obtient TAT = SAT × (1 + [[γ − 1|2]] × M²). Avec γ = 1,4, le coefficient vaut 0,2.
- r : constante de l'air, 287 J/(kg·K)
- facteur de récupération : part réellement mesurée par la sonde, 1 pour une sonde parfaite
! Exemple : SAT −50 °C, soit 223 K, à Mach 0,8. TAT = 223 × 1,128 = 251,5 K, soit −21,5 °C.
x Le Mach intervient au carré, car l'échauffement vient de l'énergie cinétique, qui dépend de V².
x Le signe moins refroidirait l'air. Le comprimer sur la sonde le réchauffe.
x Il manque la multiplication par la température : l'écart serait inférieur à 1 K à tout Mach de croisière.
# ic2
? Le son est une vibration transmise de molécule en molécule. Plus l'air est chaud, plus les molécules vont vite, plus le son se propage vite. La pression n'intervient pas.
= a = √(γ × r × T). Avec γ = 1,4 et r = 287, a = 20,05 × √T en m/s. On multiplie par 1,944 pour passer en kt : environ 38,95 × √T.
- T : température statique en kelvins, soit °C + 273
! À 15 °C : 38,95 × √288 = 661 kt. À −56,5 °C : 573 kt.
x Sans la racine, on trouverait plus de 11 000 kt à 288 K.
x À composition d'air constante, l'effet de la pression et celui de la densité s'annulent. Seule la température reste.
x 661 kt est déjà la vitesse du son au niveau de la mer en ISA. Il faudrait la multiplier par √ du rapport des températures.
# ic3
? Le blanc couvre la plage d'utilisation des volets. Son bas est VS0, vitesse de décrochage en configuration atterrissage. Son haut est VFE, limite de résistance des volets sortis.
= Les efforts aérodynamiques varient comme V². À 10 % au-dessus de VFE, ils sont déjà 21 % plus forts que prévu.
! VS0 : 0 comme « tout sorti ». Certains avions autorisent un premier cran de volets au-dessus de l'arc blanc : le manuel le précise.
x C'est l'arc vert, la plage normale en lisse.
x L'arc blanc commence à la vitesse de décrochage volets sortis, VS0, plus faible que VS1.
x Sortir les volets jusqu'à VNO les endommagerait. La borne haute est VFE.
# ic4
? Le vert est la plage normale, de VS1 (décrochage en configuration donnée, souvent lisse) à VNO. Dans le jaune, une forte rafale peut dépasser la résistance de la structure : on n'y va qu'en air calme.
? Le trait rouge VNE ne se dépasse jamais, à cause du flutter et des charges.
! VNO : Normal Operating. VNE : Never Exceed. Les arcs sont en IAS.
x C'est l'arc blanc, plage d'utilisation des volets.
x C'est l'arc jaune, réservé à l'air calme.
x La partie entre VNO et VNE est jaune : une rafale peut y dépasser les charges prévues.
# ic5
? Le champ terrestre a une part horizontale, qui oriente l'aimant, et une part verticale, qui le fait plonger. À l'équateur magnétique, le champ est horizontal : l'orientation est la plus franche et les erreurs de virage et d'accélération sont presque nulles.
= H = champ total × cos(inclinaison), et part verticale = champ total × sin(inclinaison). Le modèle magnétique mondial distingue deux zones : prudence quand H est entre 2 et 6 microteslas, compas non fiable en dessous de 2.
! Près des pôles magnétiques, l'inclinaison approche 90° : le compas ne sait plus où pointer.
x Le champ y plonge presque à la verticale. La composante horizontale devient trop faible pour orienter la rose.
x L'inclinaison y est déjà forte, avec des erreurs de virage et d'accélération nettes.
x Les pôles magnétiques en sont proches à l'échelle de la Terre : le champ horizontal y est faible aussi.
# ic6
? L'aimant est équilibré avec un poids décalé vers l'équateur pour compenser l'inclinaison du champ. Ce poids a de l'inertie : quand l'avion accélère vers l'est ou l'ouest, il reste en arrière et fait tourner la rose vers le nord.
? En ralentissant, il part en avant et l'effet s'inverse : l'indication va vers le sud.
! Rien aux caps nord et sud, maximum aux caps est et ouest, tout inversé dans l'hémisphère sud.
x C'est le sens de l'hémisphère sud.
x Le centre de gravité reste en arrière dans un cas et part en avant dans l'autre : le sens doit s'inverser.
x C'est l'erreur de virage qui domine au nord et au sud. L'erreur d'accélération est maximale à l'est et à l'ouest.
# ic7
@ gyro
? Le gyro reste fixe dans l'espace pendant que la Terre tourne. Le cap affiché s'éloigne donc peu à peu du vrai cap.
= [[360°|24 h]] = 15° par heure pour la rotation complète. On ne garde que la part autour de la verticale du lieu : multiplication par sin(latitude).
- latitude 0° : 0 ; 30° : 7,5 ; 60° : 13 ; 90° : 15° par heure
! Vers l'est, le déplacement de l'avion s'ajoute à la rotation terrestre. Vers l'ouest, il s'en retranche.
x Avec le cosinus, la dérive serait maximale à l'équateur, alors qu'elle y est nulle.
x La tangente intervient dans la dérive due au déplacement de l'avion, pas à la rotation de la Terre.
x Cette valeur n'est vraie qu'aux pôles.
# ic8
? Un rotor qui tourne vite a une grande quantité de rotation, le moment cinétique. Plus elle est grande, plus il est difficile de changer la direction de l'axe : c'est la rigidité.
= Moment cinétique H = I × Ω. Vitesse de précession = [[couple appliqué|H]].
- I : moment d'inertie, grand si la masse est loin de l'axe
- Ω : vitesse de rotation du rotor
! Rigidité et précession sont opposées. Un gyro à dépression avec une pompe faible tourne lentement : il devient paresseux et précesse davantage.
x Ralentir le rotor réduit le moment cinétique, qui dépend autant de la vitesse que de l'inertie.
x L'inertie augmente avec la distance de la masse à l'axe, au carré. Il faut la placer en périphérie.
x Une force plus grande augmente la précession. Elle ne rend pas le gyroscope plus rigide.
# ic9
? Le système surveille ses propres erreurs. Après une panne, il se déconnecte proprement, avion compensé, sans embardée. Il lui manque seulement la redondance pour finir l'atterrissage.
? L'exploitation exige donc une hauteur de décision : si l'automatisme s'arrête, le pilote voit assez pour atterrir ou remet les gaz.
! Passive : elle se retire sans gêner. Operational : elle continue à fonctionner.
x C'est la définition d'un système fail-operational.
x Aucune remise de gaz automatique n'est imposée. Le pilote doit reprendre la main.
x Un système fail-passive évite justement tout écart important de trim ou de trajectoire.
# ic10
? Chaque mode couvre une façon classique de heurter le sol avec un avion en bon état. Tous partent de la hauteur radiosonde, comparée au vario, au rapprochement, à la configuration ou au glide.
? Le radioaltimètre est la donnée commune : s'il tombe en panne, le GPWS de base est perdu.
! Moyen simple : 1 je tombe, 2 le sol monte, 3 je retombe après décollage, 4 je suis mal configuré, 5 je suis sous le glide.
x Mode 1 : taux de descente excessif, quel que soit le relief.
x Mode 3 : perte d'altitude après le décollage ou une remise de gaz.
x Mode 5 : trajectoire sous le plan de descente ILS.
# ic11
? La TA prépare l'équipage : regarder dehors, se tenir prêt. L'affichage horizontal est peu précis, donc manœuvrer dessus pourrait créer un conflit. La RA est calculée et coordonnée avec l'autre avion.
? Les seuils sont en temps avant le croisement, souvent 20 à 48 secondes pour une TA et 15 à 35 pour une RA selon l'altitude.
! TA : je regarde. RA : je suis l'ordre vertical tout de suite.
x Un TA ne demande aucune manœuvre. Et un RA prime sur la clairance : on ne l'attend pas.
x Le TCAS ne donne que des ordres verticaux. Son relèvement est trop imprécis pour guider un virage.
x Les deux rôles sont inversés.
# ic12
@ froid
? L'altimètre suppose une colonne d'air ISA. Si elle est plus froide, elle est plus tassée, et la hauteur réelle est plus petite que la hauteur lue.
= Épaisseur d'une couche = [[r × T|g]] × ln([[P bas|P haut]]). Elle est proportionnelle à T. 10 K de moins sur 250 à 288 K enlèvent 3,5 à 4 %.
! 10 000 ft lus par ISA−20 : 8 % de moins, donc environ 9 200 ft. On applique la correction à la hauteur au-dessus de la station qui donne le QNH.
x Trop faible : une couche d'air à 250 K s'épaissit de 4 % pour 10 K.
x Trop fort : il faudrait un écart de 25 °C environ pour atteindre 10 %.
x Il manque un facteur 10 : 4 % de 1 000 ft font 40 ft.
# gi1
? L'altimètre a trois aiguilles parce qu'une seule ne pourrait pas être à la fois précise et couvrir toute la plage. La longue fait un tour en 1 000 ft, la courte et large en 10 000 ft, la fine à triangle en 100 000 ft.
? Lis de la plus lente à la plus rapide : dizaines de milliers, milliers, centaines. Chaque petite graduation vaut 20 ft avec la longue aiguille.
? Contrôle de cohérence : la position de chaque aiguille dépend de la suivante. À 9 800 ft, celle des milliers est presque sur 10, pas sur 9.
! L'erreur de 1 000 ft arrive quand une aiguille est juste avant un chiffre : on lit toujours le chiffre déjà dépassé.
# gi2
? Les couleurs montrent d'un coup d'œil les limites de structure et de portance. Le bas de chaque arc est une vitesse de décrochage, le haut une limite de résistance.
- VS0 : bas de l'arc blanc, volets et train sortis
- VS1 : bas de l'arc vert, configuration donnée, souvent lisse
- VFE : haut de l'arc blanc, volets sortis
- VNO : limite entre vert et jaune
- VNE : trait rouge
? VS0 est plus faible que VS1, car les volets augmentent la portance maximale : l'aile soutient l'avion à une vitesse plus basse.
! VA, la vitesse de manœuvre, n'est pas marquée par une couleur : elle change avec la masse. Il faut la connaître.
# gi3
? L'horizon représente le vrai horizon et ta maquette reste fixe au centre. Si tu t'inclines à droite, l'horizon semble basculer à gauche, comme à travers le pare-brise.
? Tangage : compte les traits entre la ligne d'horizon et le centre de la maquette. Horizon plus bas que la maquette : tu es à cabrer. Horizon plus haut : à piquer.
? Roulis : lis le triangle sur l'arc du haut, avec des repères à 10, 20, 30, 45 et 60°.
! Pour le sens de l'inclinaison, regarde quelle aile de la maquette est la plus proche du sol brun : c'est l'aile basse.
# gi4
? Le PFD reprend le T de base des anciens tableaux de bord : vitesse à gauche, assiette au centre, altitude à droite, cap en bas. Le circuit visuel ne change donc pas d'un avion à l'autre.
? Le FMA, tout en haut, indique les modes actifs de la poussée, du latéral et du vertical. Beaucoup d'incidents viennent d'un mode supposé et non lu.
! Après chaque sélection : je choisis, je lis le FMA, j'annonce.
# gi5
@ virage
? La bille est un petit pendule. Elle montre où te pousse la résultante du poids et de la force centrifuge. En virage coordonné, cette résultante passe dans l'axe de l'avion et la bille reste au centre.
? Slip : trop d'inclinaison pour le taux, la gravité l'emporte et la bille tombe vers l'intérieur. Skid : trop de lacet pour l'inclinaison, la bille part vers l'extérieur.
= Équilibre : tan φ = [[V × ω|g]]. φ trop grand : slip. ω trop grand : skid.
! Pied du côté de la bille. Le dérapage à basse vitesse en dernier virage est le plus dangereux : il mène à la vrille.
# gi6
? Le Mach est un rapport : il dit combien de fois la vitesse du son tu voles. Pour revenir à une vitesse en kt, il faut connaître la vitesse du son là où tu es, donc la température.
= Vitesse du son = √(γ × r × T) = 20,05 × √T en m/s, soit 38,95 × √T en kt. Puis TAS = Mach × vitesse du son, par définition du Mach.
- T : température statique en kelvins, soit °C + 273
- γ : 1,4 ; r : 287 J/(kg·K)
? L'altitude n'apparaît pas : seule la température compte.
! Erreurs classiques : garder les °C, ou utiliser la TAT au lieu de la SAT.
# gi7
@ froid
? Le calage dit à l'altimètre quelle pression correspond à zéro. Si tu cales 1013 alors que la vraie pression au niveau de la mer est plus basse, l'instrument place son zéro trop bas, sous le niveau de la mer. Il lit donc trop.
= Équation hydrostatique : ΔP = ρ × g × Δh. Pour 1 hPa, soit 100 Pa : Δh = [[100|1,225 × 9,81]] = 8,3 m, donc 27 ft. C'est l'origine des 27 ft par hPa.
- ρ : 1,225 kg/m³ au niveau de la mer
- g : 9,81 m/s²
? Plus haut, l'air est moins dense et 1 hPa représente davantage : environ 50 ft vers le FL180.
! Tourner le calage vers une valeur plus grande fait monter l'indication. QNH inférieur à 1013 : tu es plus bas que le niveau lu.
# gi8
? La sonde arrête l'air et le réchauffe. Pour trouver ce qu'elle affiche, on ajoute à la température réelle la chaleur venue de la vitesse.
= cp × TAT = cp × SAT + ½V². En remplaçant V par Mach × vitesse du son, on arrive à TAT = SAT × (1 + 0,2 × M²).
- 0,2 = [[γ − 1|2]] avec γ = 1,4 pour l'air
- SAT et TAT en kelvins : obligatoire, car la formule multiplie une température absolue
! Contrôle rapide à Mach 0,8 : la TAT est environ 28 à 30 °C au-dessus de la SAT. Une TAT plus froide que la SAT est impossible.
# gi9
@ virage
? Pour tourner à 3° par seconde, plus tu vas vite, plus tu as besoin de force vers le centre, donc d'inclinaison.
= Des deux équilibres du schéma, on tire tan φ = [[V × ω|g]]. Avec ω = 3° par seconde = 0,0524 rad/s et V en kt (× 0,514 pour des m/s), tan φ = 0,00275 × V.
= Cette courbe est proche d'une droite entre 80 et 200 kt. La règle [[TAS|10]] + 7 est cette droite, choisie pour être facile de tête.
- à 100 kt : exact 15,4°, règle 17°
- à 150 kt : exact 22,4°, règle 22°
- à 200 kt : exact 28,8°, règle 27°
! Utilise la TAS, pas l'IAS. Au-delà de 25 ou 30°, on limite l'inclinaison et on accepte un taux plus faible.
# gi10
@ gyro
? Le rotor garde une direction fixe par rapport aux étoiles. La Terre tourne dessous, et la direction du nord tourne avec elle. L'instrument, lui, ne le sait pas : il affiche un cap qui dérive, alors que l'avion n'a pas bougé.
= Étape 1 : la Terre fait [[360°|24 h]] = 15° par heure. Étape 2 : un conservateur de cap ne ressent que la rotation autour de la verticale du lieu. L'axe de la Terre fait avec l'horizon un angle égal à la latitude, donc sa part verticale est sin(latitude). Étape 3 : on multiplie par la durée.
- au pôle, l'axe terrestre est vertical : sin 90° = 1, dérive de 15° par heure
- à l'équateur, il est couché à l'horizon : sin 0° = 0, aucune dérive
? Sens : vu d'en haut, le sol de l'hémisphère nord tourne vers la gauche. Le nord s'éloigne donc vers la gauche du gyro fixe, et le cap lu diminue. Dans l'hémisphère sud, il augmente.
! Dérive = 15 × sin(latitude) × heures. En vol, on ajoute l'effet du déplacement est ou ouest et le réglage de l'écrou de latitude.
`);
