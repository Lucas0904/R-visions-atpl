// Autres formulations des questions des premières matières (022, 050, 062, CPL, 031, 032, 033).
// Chaque formulation partage la leçon de la question d'origine. À charger après toutes les matières.
ATPL.bloc('022',String.raw`
& i01
v b | The pitot tube and its drain are blocked in cruise. You then DESCEND at constant power. The airspeed indicator will:
+ under-read more and more
~ over-read more and more | C'est le cas de la montée.
~ read zero | Il faudrait une entrée bouchée avec un drain libre.
~ stay constant | La statique change, donc l'indication aussi.
e Pression totale piégée, statique qui augmente en descente : la différence diminue, l'indication aussi.
v c | The ram inlet of the pitot tube is blocked by ice but the drain hole stays open. The airspeed indicator will:
+ drop towards zero
~ behave like an altimeter | Il faut que le drain soit bouché aussi.
~ over-read in descent | La pression n'est pas piégée, elle s'échappe par le drain.
~ remain correct | Il n'y a plus de pression totale.
e La pression totale s'échappe par le drain et rejoint la statique : la différence devient nulle.
& i02
v b | The static ports block at FL100 and the aircraft CLIMBS. The airspeed indicator will:
+ under-read
~ over-read | C'est le cas de la descente.
~ read correctly | La statique mesurée est fausse.
~ freeze | La pression totale continue de varier.
e La statique piégée est plus forte que la vraie en montée : la différence est trop petite, l'indication aussi.
v c | On approach, the ASI over-reads and the altimeter is frozen at a high value. The likely fault is:
+ blocked static ports, blocked at a higher altitude
~ blocked pitot tube | L'altimètre n'utilise pas la pression totale.
~ leaking pitot line | L'anémomètre lirait trop peu.
~ wrong QNH | Un mauvais calage ne fige pas l'aiguille.
e Altimètre figé : c'est la statique. En descente après blocage, l'anémomètre surestime : danger de décrochage.
& i03
v b | Altimeter constant and VSI at zero although the pitch and power clearly give a climb. The first suspicion is:
+ a blocked static source
~ a blocked pitot tube | Altimètre et variomètre continueraient de fonctionner.
~ a failed gyro | Ces deux instruments n'ont pas de gyroscope.
~ an ISA deviation | Elle décale l'altitude vraie, elle ne fige rien.
e Prends la statique de secours. Dans une cabine non pressurisée, elle lit un peu trop haut et trop vite.
& i04
v b | During a DESCENT at constant CAS in the ISA troposphere:
+ TAS and Mach number both decrease
~ TAS increases and Mach number decreases | Les deux varient dans le même sens.
~ TAS and Mach number both increase | C'est la montée.
~ TAS decreases and Mach number is constant | Le Mach dépend lui aussi de l'altitude à CAS constante.
e L'inverse de la montée : la densité et la température augmentent.
& i05
v b | A jet DESCENDS at constant Mach number. The crew must watch especially:
+ VMO, because CAS increases
~ MMO, because Mach increases | Le Mach est tenu constant.
~ the stall speed, because CAS decreases | La CAS augmente en descente.
~ the buffet margin, because TAS decreases | La TAS augmente avec la température.
e À Mach constant en descente, la CAS augmente vite : on change pour une CAS constante au niveau de transition.
& i06
v b | You fly at a constant indicated altitude towards much WARMER air. Your true altitude:
+ increases
~ decreases | C'est le cas de l'air plus froid.
~ is unchanged | Il faudrait une atmosphère standard tout du long.
~ equals the QNH altitude exactly | L'altimètre suppose toujours l'atmosphère standard.
e Les couches de pression sont plus espacées dans l'air chaud.
& i07
v b | Which correction must be applied to EAS to obtain TAS?
+ density
~ compressibility | Elle sépare la CAS de l'EAS.
~ position error | Elle sépare l'IAS de la CAS.
~ instrument error | Elle se corrige au tout début.
e TAS = EAS divisée par la racine de la densité relative.
& i08
v b | A simple machmeter has a blocked static source and the aircraft climbs. The indicated Mach number is:
+ too low
~ too high | Ce serait en descente.
~ correct, because temperature is not used | La température n'est pas en cause, mais la statique est fausse.
~ zero | La pression totale fonctionne encore.
e Mach lié au rapport de Pt − Ps sur Ps. Statique piégée trop forte : le rapport est trop petit.
& i09
v b | The gauge shows TAT −20 °C at Mach 0.80. The SAT is:
+ colder than −20 °C
~ warmer than −20 °C | L'air s'échauffe en étant arrêté : la TAT est la plus haute.
~ exactly −20 °C | Seulement à vitesse nulle.
~ impossible to compare | Mach et TAT suffisent à calculer la SAT.
e À Mach 0,80, l'écart est d'environ 30 °C : la SAT est proche de −49 °C.
& i10
v b | Compared with a basic VSI, an IVSI:
+ responds with practically no lag, using accelerometers
~ needs no static pressure | Il l'utilise toujours.
~ shows the climb gradient | Il montre un taux, pas une pente.
~ is unaffected by turns | Un facteur de charge peut au contraire l'induire en erreur.
e Les masses d'inertie créent la différence de pression avant que la fuite calibrée ne réagisse.
& i11
v b | Total air temperature is lost. Which indication is still available from the ADC?
+ Mach number
~ TAS | Elle demande la température.
~ SAT | Elle se calcule à partir de la TAT.
~ wind | Il faut la TAS pour le calculer.
e Le Mach ne dépend que des pressions.
& i12
v b | Northern hemisphere, direct reading compass: you turn onto SOUTH. You should roll out:
+ after the compass has passed 180°
~ before the compass reaches 180° | C'est la règle vers le nord.
~ exactly at 180° | L'erreur de virage est maximale au nord et au sud.
~ only after the heading has oscillated twice | On anticipe, on n'attend pas.
e Le compas avance quand on passe par le sud. On dépasse le cap voulu.
& i13
v b | Northern hemisphere, heading EAST: the aircraft DECELERATES. The direct reading compass shows an apparent turn towards:
+ south
~ north | C'est l'accélération.
~ east, without change | L'erreur est maximale à l'est et à l'ouest.
~ west | L'erreur ne va que vers le nord ou le sud.
e Mémo ANDS : accélération nord, décélération sud.
v c | In the SOUTHERN hemisphere, accelerating on heading 270° makes the compass show an apparent turn towards:
+ south
~ north | C'est l'hémisphère nord.
~ west, without change | L'erreur est maximale sur ce cap.
~ east | L'erreur ne va que vers le nord ou le sud.
e Tout s'inverse avec l'inclinaison magnétique.
& i14
v b | The flux valve is normally installed near the wing tip because:
+ it is far from magnetic disturbances of the aircraft
~ it needs the airflow for cooling | Il ne chauffe pas.
~ it measures airspeed | Il mesure le champ magnétique.
~ it must move with the ailerons | Il est indépendant des gouvernes.
e Loin des moteurs, des câbles et de l'acier, la déviation est plus faible.
& i15
v b | An uncorrected directional gyro stays on a stationary aircraft at the EQUATOR. The drift due to earth rotation is:
+ zero
~ 15° per hour | C'est la valeur au pôle.
~ 7.5° per hour | C'est la valeur à 30° de latitude.
~ 360° per hour | La Terre fait 360° en un jour.
e 15° par heure × sinus de la latitude. Sinus de 0° = 0.
& i16
v b | Which gyro instrument has a horizontal spin axis and measures rate rather than attitude?
+ the turn indicator
~ the attitude indicator | Axe vertical, il montre une position.
~ the directional indicator | Axe horizontal, mais il montre un cap.
~ the magnetic compass | Ce n'est pas un gyroscope.
e Gyro à un degré de liberté : un ressort mesure la précession, donc le taux.
& i17
v b | At constant bank angle, if TAS increases, the rate of turn:
+ decreases
~ increases | Il faudrait plus d'inclinaison.
~ is unchanged | Le rayon et le taux dépendent de la vitesse.
~ doubles | Le taux est inversement proportionnel à la vitesse.
e Taux proportionnel à la tangente de l'inclinaison, divisé par la vitesse vraie.
& i18
v b | Without its dither motor, a ring laser gyro would, at very low rotation rates:
+ show no rotation, because of laser lock-in
~ overheat | Le problème est optique, pas thermique.
~ precess like a mechanical gyro | Il n'a pas de masse en rotation.
~ measure twice the real rate | Il ne mesure plus rien au contraire.
e Les deux faisceaux se couplent. La vibration les sépare.
& i19
v b | Which value can an IRS NOT find by itself during alignment, so that the crew must enter it?
+ the longitude
~ true north | Trouvé par la rotation terrestre.
~ the local vertical | Trouvée par la pesanteur.
~ the approximate latitude | Calculée, puis comparée à celle entrée.
e La rotation de la Terre est la même à toutes les longitudes : aucune mesure ne les distingue.
& i20
v b | A Schuler-tuned inertial system shows a ground speed error that:
+ oscillates with a period of about 84 minutes
~ grows without limit | L'erreur de position peut croître, celle de vitesse oscille.
~ disappears after 24 minutes | Aucun mécanisme ne l'annule ainsi.
~ is constant for the whole flight | Elle change de signe régulièrement.
e La valeur vient d'un pendule qui aurait la longueur du rayon terrestre.
& i21
v b | In an inertial system, integrating acceleration ONCE gives:
+ speed
~ distance | Il faut intégrer deux fois.
~ heading | Il vient des gyromètres.
~ latitude | Elle vient de la distance, donc de deux intégrations.
e Accélération, puis vitesse, puis distance.
& i22
v b | In an autopilot, holding a selected altitude or following a localiser is the task of:
+ the outer loop, guidance
~ the inner loop, stabilisation | Elle tient l'attitude demandée.
~ the yaw damper | Il amortit le roulis hollandais.
~ the trim system | Il décharge la profondeur.
e La boucle externe demande une attitude, la boucle interne la réalise.
& i23
v b | The flight director vertical bar is to the RIGHT of the aircraft symbol. You should:
+ bank to the right until it is centred
~ bank to the left | Tu t'en éloignerais.
~ use right rudder only | La barre commande une inclinaison.
~ wait for the bar to come back | Elle attend ta correction.
e Règle simple : dirige toujours le symbole vers la barre.
& i24
v b | After one failure, an automatic landing system can no longer land by itself but the aircraft stays in trim. It is:
+ fail-passive
~ fail-operational | Il continuerait l'atterrissage.
~ fail-hard | Ce n'est pas une catégorie de certification d'atterrissage.
~ fail-safe with full redundancy | La redondance complète donnerait fail-operational.
e Le pilote reprend, ou remet les gaz.
& i25
v b | Which system opposes Dutch roll by sending small rudder inputs?
+ the yaw damper
~ the Mach trim | Il agit en tangage.
~ the stick shaker | Il prévient du décrochage.
~ the autothrottle | Il règle la poussée.
e Il réagit à la vitesse de lacet mesurée.
& i26
v b | Above the critical Mach number, a jet without Mach trim tends to:
+ pitch nose down as speed increases
~ pitch nose up as speed increases | Le centre de poussée recule, donc l'avion pique.
~ roll to the right | L'effet est longitudinal.
~ yaw continuously | Pas d'effet direct en lacet.
e « Tuck under ». Le système braque le stabilisateur à cabrer.
& i27
v b | In a vertical speed (V/S) mode with autothrottle, airspeed is controlled by:
+ thrust
~ pitch | La profondeur est prise par le taux choisi.
~ the trim | Il ne fait que décharger.
~ the spoilers | Ils ne sont pas automatiques dans ce rôle.
e Danger : un taux de montée trop fort fait chuter la vitesse, car la poussée est déjà au maximum.
& i28
v b | You receive a "GLIDESLOPE" aural warning. It means that you are:
+ too far below the ILS glide path
~ too far above the ILS glide path | Le mode 5 protège du sol.
~ sinking after take-off | C'est le mode 3.
~ without the landing flaps | C'est le mode 4.
e Mode 5. L'alarme devient plus forte si l'écart et la proximité du sol augmentent.
v b2 | Which GPWS mode warns of altitude loss after take-off or go-around?
+ Mode 3
~ Mode 1 | Taux de descente excessif.
~ Mode 2 | Rapprochement excessif du relief.
~ Mode 5 | Sous le plan de descente.
e « Don't sink ». Modes : 1 descente, 2 relief, 3 perte après décollage, 4 configuration, 5 glide.
& i29
v b | Basic GPWS gives little warning when flying towards a sheer cliff because:
+ it only looks straight down with the radio altimeter
~ its database has expired | Il n'utilise pas de base de données de terrain.
~ it needs GPS | C'est le TAWS qui en a besoin.
~ it is inhibited at high speed | Ce n'est pas la raison.
e Le relief monte trop vite sous l'avion : l'alarme arrive trop tard.
& i30
v b | Against an intruder with Mode A only, without altitude reporting, TCAS II can give:
+ a traffic advisory only
~ a resolution advisory in the vertical plane | Il faut l'altitude de l'intrus.
~ no information at all | Sans aucun transpondeur, oui. Ici il répond.
~ a horizontal resolution advisory | TCAS II ne commande que dans le plan vertical.
e Sans altitude, impossible de choisir monter ou descendre.
& i31
v b | After "CLEAR OF CONFLICT", the crew should:
+ return promptly to the ATC clearance and inform ATC
~ keep the RA altitude until landing | L'écart n'est plus justifié.
~ wait for ATC to call | C'est à l'équipage d'informer.
~ switch the transponder off | Il reste indispensable.
e « Clear of conflict, returning to… ».
& i32
v b | The radio altimeter measures:
+ the height above the surface directly below
~ the altitude above mean sea level | Il ne connaît pas le niveau de la mer.
~ the pressure altitude | C'est l'altimètre barométrique.
~ the distance to the runway threshold | C'est le DME ou le FMS.
e Bande des 4 200 à 4 400 MHz, utile sous 2 500 ft.
& i33
v b | On the speed tape, the trend arrow points 15 kt BELOW the present speed. If nothing changes, in about 10 seconds the speed will be:
+ 15 kt lower
~ 15 kt higher | La flèche irait vers le haut.
~ equal to the selected speed | La tendance ne connaît pas la vitesse choisie.
~ unchanged | La flèche serait absente.
e Elle prolonge l'accélération actuelle de 10 secondes.
& i34
v b | On an EFIS display, AMBER is normally used for:
+ a caution that requires awareness and possible later action
~ an immediate warning | C'est le rouge.
~ a normal engaged mode | C'est le vert.
~ sky and advisory text only | Le ciel est bleu, les conseils cyan ou blanc.
e Rouge : tout de suite. Ambre : attention. Vert : normal.
& i36
v b | If EPR is not available, thrust on a high-bypass engine is set using:
+ N1
~ N2 | Le corps haute pression représente moins bien la poussée.
~ oil pressure | Paramètre de santé.
~ EGT | Limite, pas mesure de poussée.
e La soufflante donne l'essentiel de la poussée.
& i37
v b | Exhaust gas temperature is measured with thermocouples because they:
+ work at very high temperatures and generate their own voltage
~ need a high supply voltage | Ils n'ont besoin d'aucune alimentation.
~ measure pressure as well | Ils ne mesurent que la température.
~ are accurate only below 100 °C | Ils supportent plus de 1 000 °C.
e Deux métaux différents, une soudure chaude et une froide.
& i38
v b | The FMS database expires tomorrow at 0000 UTC. The cycle it follows is called:
+ AIRAC, 28 days
~ NOTAM, 90 days | Un NOTAM couvre du temporaire, sans cycle.
~ TAF, 30 hours | C'est une prévision météo.
~ AIP, one year | L'AIP est modifié à chaque cycle.
e Cycle AIRAC de 28 jours, donc 13 cycles par an.
& i39
v b | On an ARINC 429 bus:
+ one transmitter feeds one or more receivers in one direction
~ all units transmit and receive on the same pair | C'est un bus bidirectionnel comme l'ARINC 629.
~ data travel by radio | C'est une paire de fils torsadés.
~ only analogue signals are carried | Les mots sont numériques, de 32 bits.
e Pour répondre, il faut un second bus dans l'autre sens.
& i40
v b | Which system sends text clearances between controller and pilot?
+ CPDLC
~ ADS-C | Il envoie automatiquement position et intentions.
~ SELCAL | Il appelle l'équipage par une sonnerie.
~ ACARS OOOI messages | Ils sont pour la compagnie.
& ic3
v b | The upper limit of the white arc on the ASI is:
+ VFE, maximum speed with flaps extended
~ VNO, normal operating limit | C'est le haut de l'arc vert.
~ VNE, never exceed speed | C'est le trait rouge.
~ VLO, landing gear operating speed | Elle n'est pas marquée par un arc.
e Arc blanc : de VS0 à VFE.
& ic4
v b | The yellow arc on the ASI may be used:
+ only in smooth air, with caution
~ only with flaps extended | C'est l'arc blanc.
~ never | C'est au-delà du trait rouge.
~ for normal climbs in turbulence | En turbulence, on ralentit vers VA.
e Arc jaune : de VNO à VNE, en air calme seulement.
& ic5
v b | A direct reading compass becomes unusable near the magnetic poles because:
+ the horizontal component of the earth's field becomes too weak
~ the vertical component disappears | Elle devient au contraire maximale.
~ the variation is zero | Elle y varie très vite.
~ the liquid freezes | Les compas supportent le froid.
e L'aiguille cherche à pointer vers le bas.
& ic7
v b | At latitude 90°N, the apparent drift of an uncorrected directional gyro is:
+ 15° per hour
~ 0° per hour | C'est à l'équateur.
~ 7.5° per hour | C'est à 30°.
~ 10.6° per hour | C'est à 45°.
e 15 × sinus de 90° = 15.
& ic8
v b | Which change makes a mechanical gyro LESS rigid?
+ a lower rotor speed
~ a heavier rotor | Il devient plus rigide.
~ a larger rotor radius | Il devient plus rigide.
~ a higher rotor speed | Il devient plus rigide.
e Rigidité : moment d'inertie × vitesse de rotation. Une dépression trop faible ralentit le rotor.
& ic11
v b | TCAS announces "TRAFFIC, TRAFFIC". The correct response is to:
+ look for the traffic and prepare, without manoeuvring on this alert alone
~ climb immediately | On ne manoeuvre que sur un RA.
~ descend immediately | On ne manoeuvre que sur un RA.
~ switch to TA ONLY | On perdrait la protection.
e TA : prépare-toi. RA : exécute.
& ic12
v b | QNH set, indicated altitude 10 000 ft, ISA −25 °C. The true altitude is about:
+ 9 000 ft
~ 10 000 ft | Seulement en atmosphère standard.
~ 11 000 ft | L'air froid donne moins, pas plus.
~ 7 500 ft | Correction 2,5 fois trop grande.
e 4 % par 10 °C : 25 °C donnent 10 %, soit 1 000 ft de moins.
`);
ATPL.bloc('050',String.raw`
& m01
v b | Where is the tropopause lowest and warmest?
+ over the poles
~ over the equator | Elle y est haute et froide.
~ over the tropics in summer | Elle y est proche de sa hauteur maximale.
~ at the same level everywhere | Elle varie d'environ 8 à 16 km.
& m02
v b | The actual temperature at FL390 is −50 °C. Compared with ISA it is:
+ ISA +6.5
~ ISA −6.5 | L'air est plus chaud que −56,5 °C.
~ ISA +13 | On a continué à perdre 2 °C par 1 000 ft au-dessus de la tropopause.
~ ISA | L'ISA y est à −56,5 °C.
e Au-dessus de 36 090 ft, ISA constante : −56,5 °C. L'écart vaut 6,5 °C.
& m03
v b | Density altitude is LOWER than pressure altitude when the air is:
+ colder than ISA
~ warmer than ISA | La densité baisse, l'altitude densité monte.
~ exactly ISA | Les deux sont égales.
~ more humid than usual | L'humidité augmente un peu l'altitude densité.
e Environ 120 ft par degré d'écart.
& m04
v b | In the SOUTHERN hemisphere, with your back to the wind, low pressure is on your:
+ right
~ left | C'est l'hémisphère nord.
~ front | Le vent en altitude suit les isobares.
~ back | Le vent en altitude suit les isobares.
e La force de Coriolis change de côté.
& m05
v b | For the same gradient and latitude, the wind around a HIGH, compared with the geostrophic wind, is:
+ stronger
~ weaker | C'est autour d'une dépression.
~ equal | Les isobares courbes modifient l'équilibre.
~ calm | Les hautes pressions ont en général de faibles gradients, mais ici le gradient est donné.
e Autour d'un anticyclone, la force centrifuge s'ajoute au gradient.
& m06
v b | Northern hemisphere: you CLIMB from the surface to 2 000 ft over land. The wind normally:
+ veers and increases
~ backs and increases | Dans l'hémisphère nord, il tourne à droite en montant.
~ veers and decreases | Le frottement diminue avec la hauteur : il se renforce.
~ backs and decreases | C'est ce qui arrive en descendant.
e Moins de frottement : plus de vitesse, plus de Coriolis.
& m07
v b | Flying at constant FL with drift to the LEFT in the northern hemisphere, you are flying towards:
+ high pressure, and true altitude increases
~ low pressure, and true altitude decreases | C'est une dérive à droite.
~ high pressure, and true altitude decreases | Vers la haute pression, les surfaces s'élèvent.
~ an area with no pressure change | Un vent de travers indique un gradient le long de la route.
e Vent de la droite : la dépression est derrière toi.
& m08
v b | At night in clear weather near the coast, the usual local wind is a:
+ land breeze, from land to sea, weaker than the sea breeze
~ sea breeze, from sea to land | C'est l'après-midi.
~ foehn | Il vient d'un relief et d'un vent synoptique.
~ land breeze, stronger than the sea breeze | L'écart de température est plus faible la nuit.
e La terre se refroidit plus vite que la mer.
& m09
v b | On the WINDWARD side of a mountain range in foehn conditions you expect:
+ cloud and precipitation
~ warm, dry air and good visibility | C'est sous le vent.
~ a temperature inversion only | L'air monte et se refroidit.
~ clear skies with strong gusts | C'est plutôt sous le vent.
e L'eau tombe au vent, la chaleur latente reste dans l'air qui redescend.
& m10
v b | You encounter CAT when flying with the wind along a jet stream. A good first action, if possible, is to:
+ change level or track, as the turbulent layer is usually shallow
~ increase speed to leave quickly | On prend la vitesse de turbulence, plus faible.
~ extend the flaps | On augmente les charges sur l'aile.
~ fly faster along the jet core | On reste dans la même zone.
e Couche mince et longue dans le sens du vent.
& m11
v b | Looking downwind in the northern hemisphere, the cold air of the polar front jet is on your:
+ left
~ right | C'est l'air chaud.
~ both sides | Le jet sépare les deux masses d'air.
~ above only | La différence est surtout horizontale.
e Basse pression et froid à gauche.
& m12
v b | The environmental lapse rate is 1 °C per 1 000 ft. The atmosphere is:
+ absolutely stable
~ absolutely unstable | Il faudrait plus de 3 °C par 1 000 ft.
~ conditionally unstable | Il faudrait une valeur entre les gradients saturé et sec.
~ neutral for dry air | Il faudrait 3 °C par 1 000 ft.
e Plus petit que le gradient saturé, d'environ 1,8 °C.
v c | An environmental lapse rate of 4 °C per 1 000 ft means the air is:
+ absolutely unstable
~ absolutely stable | Il faudrait moins de 1,8.
~ conditionally unstable | Entre 1,8 et 3 seulement.
~ isothermal | Isotherme veut dire zéro.
e Supérieur au gradient sec de 3 °C : toute particule soulevée continue de monter.
& m14
v b | A parcel of air is cooled at constant pressure down to its dew point. Its relative humidity becomes:
+ 100%
~ 50% | La valeur dépend du point de départ, mais finit à 100 % au point de rosée.
~ 0% | L'air est au contraire saturé.
~ unchanged | Elle augmente pendant tout le refroidissement.
e Un petit écart entre température et point de rosée annonce brouillard ou nuage bas.
& m15
v b | The saturated lapse rate is closest to the dry lapse rate when the air is:
+ very cold
~ very warm | L'air chaud contient beaucoup d'eau, donc beaucoup de chaleur latente.
~ at sea level in the tropics | C'est là que l'écart est le plus grand.
~ just below freezing in summer | Il reste encore de la vapeur.
e Air froid : très peu de vapeur, presque pas de chaleur libérée.
& m16
v b | Which change is most likely to CLEAR radiation fog in the morning?
+ surface heating by the sun or an increase in wind
~ further cooling | Il s'épaissit.
~ a clear sky at dusk | C'est la condition de formation.
~ a rise in relative humidity | Le brouillard tient.
e Il se lève souvent en stratus bas avant de disparaître.
v c | A wind of 2 to 8 kt, a clear night, moist air over land in a high. Expect:
+ radiation fog
~ advection fog | Il demande de l'air humide arrivant sur une surface froide.
~ steaming fog | Air très froid sur eau plus chaude.
~ frontal fog | Il demande un front et de la pluie.
e Air humide, ciel clair, vent faible, au-dessus de la terre : les quatre conditions sont réunies.
& m17
v b | Sea fog on a cool coast in spring, with a 15 kt wind, is most likely:
+ advection fog
~ radiation fog | Il ne se forme pas en mer, ni avec 15 kt.
~ hill fog | Il se forme sur une pente.
~ smoke haze | Ce n'est pas de l'eau.
e Il peut durer des jours et résiste au vent.
& m18
v b | Showers, rather than continuous rain, come from:
+ cumulonimbus and large cumulus
~ nimbostratus | Pluie continue.
~ stratus | Bruine.
~ cirrostratus | Aucune précipitation au sol.
e Nuage à extension verticale : averse. Nuage en couche : continu.
& m20
v b | Below cloud ahead of a winter warm front, you meet freezing rain. The warm air is:
+ above you
~ below you | L'air froid est au sol.
~ only behind you | Il surplombe déjà l'air froid.
~ absent | La pluie a dû fondre quelque part plus haut.
e Monter dans l'air chaud ou faire demi-tour : la pluie se congèle seulement sous 0 °C.
& m21
v b | Behind a cold front in the northern hemisphere, compared with ahead:
+ the wind veers, pressure rises and visibility improves
~ the wind backs, pressure falls and visibility drops | Tout est inversé.
~ the wind veers, pressure falls and temperature rises | La pression monte et il fait plus froid.
~ nothing changes | Le passage est net.
& m22
v b | Cirrus, then cirrostratus, then altostratus thicken from the west. You are approaching:
+ a warm front
~ a cold front | Ses nuages arrivent d'un coup, à extension verticale.
~ the centre of a high | Peu de nuages.
~ a sea breeze front | Trop petite échelle.
e Le Ci peut précéder le front au sol de 500 à 600 NM.
& m23
v b | An air mass becomes more STABLE in its lower layers when it moves over a surface that is:
+ colder
~ warmer | Chauffée par dessous, elle devient instable.
~ at the same temperature | Rien ne change.
~ mountainous | Le relief soulève, il ne stabilise pas.
e Tropical maritime vers le nord : stratus, bruine et brouillard.
& m25
v b | Which visibility problem is typical of a stable winter high over industrial land?
+ haze or fog trapped under an inversion
~ blowing snow | Il faut du vent.
~ heavy showers | Il faut de l'instabilité.
~ sandstorms | Autre climat.
e La subsidence crée un couvercle.
& m27
v b | A tropical revolving storm loses its energy quickly when it:
+ moves over land or cold water
~ moves over water warmer than 27 °C | C'est son carburant.
~ moves away from the equator over warm water | Coriolis augmente, elle peut se renforcer.
~ has weak vertical wind shear | C'est favorable.
e Plus de vapeur, donc plus de chaleur latente.
& m30
v b | Which cloud gives the greatest risk of CLEAR ice?
+ cumulonimbus between 0 °C and about −15 °C
~ cirrus at −45 °C | Cristaux seulement.
~ stratus at +5 °C | Pas de surfusion.
~ altostratus at −30 °C | Peu de grosses gouttes, plutôt du givre blanc.
e Grosses gouttes surfondues : elles coulent avant de geler.
& m31
v b | A lenticular cloud that stays in place downwind of a ridge shows:
+ mountain waves, even if the air around looks clear
~ calm air at all levels | Le rotor, dessous, peut être violent.
~ an approaching cold front | Il se déplacerait.
~ a sea breeze | Aucun rapport.
e Le nuage est immobile, l'air le traverse.
& m32
v b | A thunderstorm in the DISSIPATING stage is dominated by:
+ downdraughts
~ updraughts | C'est le stade de croissance.
~ both equally | C'est le stade mature.
~ no vertical motion | Les descendances durent encore.
e L'enclume reste, la pluie s'arrête peu à peu.
& m33
v b | On final approach, a TAILWIND suddenly changes to a headwind. The immediate effect is:
+ airspeed increases and the aircraft tends to rise above the path
~ airspeed decreases and it sinks | C'est la perte de vent de face.
~ no change of airspeed | L'inertie garde d'abord la vitesse sol.
~ ground speed doubles | L'inertie l'empêche de changer aussitôt.
e La vitesse sol ne change pas tout de suite, donc la vitesse air varie.
& m35
v b | Visibility 10 km, a few cumulus at 6 000 ft, no significant weather, MSA 3 000 ft, but a CB is reported. CAVOK:
+ may not be used because of the cumulonimbus
~ may be used | Aucun CB ni TCU n'est toléré.
~ may be used if the CB is FEW | Quelle que soit la quantité.
~ requires visibility of 5 km only | Il faut 10 km ou plus.
e Trois conditions : 10 km, pas de nuage sous 5 000 ft ou la MSA la plus haute, pas de temps significatif ni CB ou TCU.
& m36
v b | A TAF contains "BECMG 1214". The new conditions are expected:
+ at some time between 12 and 14 UTC, and permanent from 14 UTC
~ only between 12 and 14 UTC, then back | Ce serait TEMPO.
~ exactly at 12 UTC | Ce serait FM.
~ for less than one hour at a time | Ce serait TEMPO.
e BECMG : changement durable, qui se fait à un moment de la période.
v c | In a TAF, "FM111500" means:
+ a rapid and complete change from 1500 UTC on the 11th
~ temporary changes until 1500 UTC | FM n'est pas temporaire.
~ a gradual change over several hours | Ce serait BECMG.
~ a probability of 15% | Ce serait PROB, avec 30 ou 40 seulement.
e FM remplace tout ce qui précède.
& m37
v b | Which SIGMET can be valid for up to 6 hours?
+ volcanic ash or tropical cyclone
~ severe icing | 4 heures au plus.
~ severe turbulence | 4 heures au plus.
~ embedded thunderstorms | 4 heures au plus.
e 4 heures dans le cas général.
& m38
v b | METAR: BKN012. Aerodrome elevation 1 500 ft. The cloud base above mean sea level is about:
+ 2 700 ft
~ 1 200 ft | C'est la hauteur au-dessus de l'aérodrome.
~ 300 ft | On a soustrait au lieu d'ajouter.
~ 13 500 ft | BKN012 veut dire 1 200 ft.
e 1 200 + 1 500 = 2 700 ft.
& m39
v b | For a flight at FL340, the most useful upper wind chart is:
+ 250 hPa
~ 850 hPa | Environ 5 000 ft.
~ 700 hPa | Environ 10 000 ft.
~ 500 hPa | Environ 18 000 ft.
e 300 hPa vers FL300, 250 vers FL340, 200 vers FL390.
& mc4
v b | A METAR reports 6 oktas of cloud at 2 000 ft. This is coded:
+ BKN020
~ SCT020 | 3 à 4 oktas.
~ FEW020 | 1 à 2 oktas.
~ OVC020 | 8 oktas.
e BKN : 5 à 7 oktas. BKN et OVC font un plafond.
& mc6
v b | Visibility is 3 000 m in water droplets. The METAR code is:
+ BR
~ FG | Il faut moins de 1 000 m.
~ HZ | Particules sèches.
~ DZ | Précipitation.
e BR : de 1 000 à 5 000 m.
& mc7
v b | The METAR code for thunderstorm in the vicinity is:
+ VCTS
~ TSRA | Orage avec pluie sur l'aérodrome.
~ RETS | Orage récent.
~ SHRA | Averse de pluie.
e VC : aux environs, de 8 à 16 km du point de référence.
& mc9
v b | Wind of 55 kt at FL330 in a narrow band. Is it a jet stream?
+ no, it is below 60 kt
~ yes, any wind above 50 kt | Le seuil est de 60 kt.
~ yes, because of the level only | Le niveau ne suffit pas.
~ no, jet streams exist only above FL400 | Le jet polaire est vers FL300.
e Un courant-jet demande au moins 60 kt.
& mc10
v b | Moist, unstable air is present. What is still missing for a thunderstorm to develop?
+ a lifting or trigger action
~ a temperature inversion | Elle freine la convection.
~ a strong surface high | Il provoque de la subsidence.
~ a visibility above 10 km | Aucun lien.
e Relief, front, chauffage du sol ou convergence.
& mc11
v b | Compared with rime ice, clear ice is:
+ heavier, smooth and harder to remove
~ lighter and white | C'est le givre blanc.
~ formed from small droplets freezing instantly | C'est le givre blanc.
~ found only below −20 °C | Il se forme surtout de 0 à −15 °C.
e Givre clair : grosses gouttes qui coulent avant de geler. Lisse, lourd, difficile à voir.
`);
ATPL.bloc('062',String.raw`
& r01
v b | An aircraft at FL100 is out of VHF range. Which level doubles the theoretical range to a sea level station?
+ FL400
~ FL200 | La portée ne serait multipliée que par 1,41.
~ FL150 | Le gain serait de 22 % environ.
~ FL141 | On a confondu avec la racine de 2.
e La portée suit la racine de la hauteur : quatre fois plus haut, deux fois plus loin.
& r02
v b | To REDUCE the HF skip distance, at a given time, the operator should:
+ use a lower frequency
~ use a higher frequency | Elle s'enfonce plus et revient plus loin.
~ increase the transmitter power | La géométrie du trajet ne change pas.
~ use amplitude modulation | Aucun effet sur le trajet.
e Fréquence plus basse : l'onde est courbée plus tôt.
& r03
v b | An HF contact that worked at midday fades at night. You should first try:
+ a lower frequency, roughly half
~ a higher frequency, roughly double | Elle traverserait l'ionosphère affaiblie.
~ the same frequency with more power | Le trajet n'existe plus.
~ VHF 121.5 | Hors de portée optique.
e La nuit, l'ionisation baisse et l'absorption de la couche D disparaît.
& r05
v b | "Night effect" on an ADF is caused by:
+ sky waves mixing with the ground wave
~ low temperature of the antenna | La température n'agit pas.
~ static from thunderstorms | C'est un autre défaut, présent jour et nuit.
~ quadrantal error | Il vient de la structure de l'avion.
e Maximal vers le lever et le coucher du soleil. L'aiguille hésite, le signal fluctue.
& r06
v b | To minimise coastal refraction, choose an NDB located:
+ on the coast, or take a bearing crossing the coast at 90°
~ far inland, with a bearing at a small angle to the coast | C'est le pire cas.
~ on high ground inland | La réfraction reste.
~ close to another NDB | Tu ajoutes une interférence.
& r07
v b | The ADF needle swings towards a Cb instead of the beacon. For navigation you should:
+ rely on other aids until clear of the storm
~ follow the needle | Elle te mène dans l'orage.
~ increase the ADF volume | Le relèvement n'en devient pas meilleur.
~ tune an NDB with a longer range | L'orage reste plus fort dans cette bande.
e La foudre émet dans la même bande que les NDB et peut dominer la balise.
& r08
v b | You are on the 090° radial of a conventional VOR. The phase difference between the two 30 Hz signals is:
+ 90°
~ 0° | C'est le radial 360.
~ 180° | C'est le radial 180.
~ 270° | C'est le radial 270.
e Le déphasage est égal au radial magnétique.
& r09
v b | You are on the 180° radial, heading 270°. The OBS is set to 360°. The VOR indicator shows:
+ needle centred with TO
~ needle centred with FROM | Ce serait avec 180° affiché.
~ full deflection to the right | Tu es exactement sur l'axe choisi.
~ full deflection to the left | Le cap ne joue pas.
e Au sud de la station, le 360 y mène : TO. Le cap de 270° ne change rien.
& r11
v b | The VOR CDI is deflected 2 dots out of 5. You are off the selected radial by about:
+ 4°
~ 2° | Chaque point vaut 2°.
~ 10° | C'est la déviation totale.
~ 0.4° | C'est l'échelle d'un ILS.
e 10° sur 5 points, soit 2° par point.
& r13
v b | A DME shows 10 NM at 12 000 ft overhead a point near the station. The horizontal distance is about:
+ 9.8 NM
~ 10 NM | C'est la distance oblique.
~ 12 NM | L'horizontale est toujours plus courte que l'oblique.
~ 8 NM | Correction bien trop grande à cette distance.
e 12 000 ft font 2 NM. Racine de 100 − 4 = 9,8.
& r15
v b | Overhead a DME station at FL360, the indicated distance is about:
+ 6 NM
~ 0 NM | Le DME mesure en oblique.
~ 36 NM | On a confondu niveau et distance.
~ 3.6 NM | 1 NM vaut environ 6 080 ft.
e 36 000 ft divisés par 6 080 ft par mille : 5,9 NM.
& r16
v b | A DME transponder gets too many interrogations. It then:
+ reduces its sensitivity and answers the strongest signals
~ switches off | Il continue de répondre à sa capacité maximale.
~ answers the most distant aircraft first | Leurs signaux sont les plus faibles.
~ changes frequency | Son canal est fixe.
e Environ 100 avions, 2 700 réponses par seconde.
& r17
v b | On the ILS you receive the 150 Hz modulation stronger on the localiser. You are:
+ to the right of the centreline, so fly left
~ to the left of the centreline, so fly right | À gauche domine le 90 Hz.
~ above the glide path | Le glide a sa propre modulation.
~ exactly on the centreline | Les deux seraient égales.
& r19
v b | You intercept the glide slope from ABOVE. The main specific danger is to:
+ capture a false glide path at a steeper angle
~ capture the back course | C'est un défaut du localizer.
~ lose the localiser | Aucun lien direct.
~ receive the 75 MHz marker too early | Sans danger.
e Faux plans à environ 6°, 9° et plus. Contrôle altitude et distance.
& r21
v b | Raising the pulse repetition frequency (PRF) of a primary radar:
+ reduces its maximum unambiguous range
~ increases its maximum unambiguous range | L'écho lointain doit revenir avant l'impulsion suivante.
~ improves bearing resolution | Elle dépend de la largeur du faisceau.
~ has no effect | L'intervalle d'écoute raccourcit.
e Portée = [[c|2 × PRF]] : une PRF plus grande laisse moins de temps d'écoute.
& r22
v b | Range resolution of a pulse radar is improved by:
+ a shorter pulse length
~ a narrower beam | C'est la résolution en azimut.
~ a lower PRF | Elle augmente la portée.
~ a larger antenna only | Elle affine le faisceau.
e Deux cibles se séparent si elles sont espacées de plus d'une demi-longueur d'impulsion.
& r23
v b | A ground SSR interrogator transmits on:
+ 1030 MHz
~ 1090 MHz | C'est la réponse du transpondeur.
~ 978 MHz | Fréquence utilisée aux États-Unis pour l'ADS-B à basse altitude.
~ 121.5 MHz | C'est la fréquence de détresse vocale.
e 1030 à la montée, 1090 à la descente.
& r24
v b | Which target gives the WEAKEST return on an airborne weather radar?
+ dry snow and ice crystals
~ wet hail | C'est le plus fort.
~ heavy rain | Très bon réflecteur.
~ melting snow | L'eau qui l'entoure réfléchit bien.
e Un sommet de Cb fait de glace peut donc être sous-estimé : incline l'antenne vers la zone de pluie.
& r25
v b | A dark crescent behind a strong echo on the weather radar should be treated as:
+ possibly the most dangerous area
~ a clear escape route | C'est le piège classique.
~ a radar failure | C'est un effet d'atténuation.
~ clear air turbulence only | Le radar ne voit pas l'air clair.
e Ombre radar : l'énergie n'est pas passée à travers la première cellule.
& r26
v b | Which transponder mode transmits pressure altitude but has no selective address?
+ Mode C
~ Mode A | Identité seulement, sur quatre chiffres.
~ Mode S | Il a l'adresse de 24 bits.
~ Mode 4 only | Mode militaire.
e A : code. C : altitude. S : adresse, altitude et données.
& r27
v b | A GPS receiver needs a fourth satellite mainly to solve for:
+ its own clock error
~ its magnetic heading | Le GPS ne le mesure pas.
~ the wind | Calculé par le FMS avec la TAS.
~ the ionospheric delay | Traité par un modèle ou une seconde fréquence.
e Trois inconnues de position plus une de temps.
& r28
v b | Without barometric aiding, how many satellites does RAIM need to DETECT a fault, without excluding it?
+ 5
~ 4 | Assez pour la position, sans contrôle.
~ 6 | C'est pour exclure le satellite en faute.
~ 3 | Pas même une position en trois dimensions.
e 4 position, 5 détection, 6 exclusion.
& r30
v b | Which satellite geometry gives the BEST position accuracy?
+ one satellite overhead and the others spread around low above the horizon
~ all satellites close together overhead | Mauvais croisement, DOP élevée.
~ all satellites in the same direction | Mauvais croisement, DOP élevée.
~ all satellites exactly on the horizon | Mauvaise mesure verticale et signaux dégradés.
e DOP faible : bonne géométrie.
& r31
v b | An SBAS such as EGNOS sends its corrections to the aircraft by:
+ geostationary satellites, on the GPS frequency
~ a VHF data link at each aerodrome | C'est le GBAS.
~ the NDB network | Aucun lien.
~ HF radio | Aucun lien.
& r33
v b | An RNAV 1 approach transition can be flown by an aircraft without on-board performance monitoring because:
+ only RNP specifications require it
~ RNAV 1 is less accurate than RNAV 5 | RNAV 1 est plus précise.
~ ATC does the monitoring for RNP | Pour RNP, c'est l'avion.
~ RNAV 1 uses only VOR | Elle utilise GNSS ou DME et DME.
& r34
v b | RNP 0.3 requires the aircraft to stay within 0.3 NM of the path for at least:
+ 95% of the flight time
~ 100% of the flight time | Aucune spécification ne l'exige.
~ 50% of the flight time | Beaucoup trop faible.
~ 99.999% of the flight time | L'alerte joue sur une valeur plus large, deux fois la RNP.
& r36
v b | On a baro-VNAV approach in very HOT air, the actual path is:
+ steeper than published
~ flatter than published | C'est l'air froid.
~ unchanged | L'altimètre dépend de la température.
~ always 3° | Cela vaut en atmosphère standard.
e Air chaud : les couches de pression s'écartent, la vraie trajectoire est plus haute et plus pentue. Air froid : l'inverse, avec un danger de relief.
& r37
v b | At a FLY-OVER waypoint, the aircraft:
+ passes over the point before starting the turn
~ anticipates the turn and cuts the corner | C'est un fly-by.
~ holds until cleared | C'est un point d'attente.
~ stops the approach | C'est le rôle du MAPt, souvent fly-over, mais pas la définition.
e Symbole entouré d'un cercle sur la carte.
& rc1
v b | Station passage aside, QDM is the:
+ magnetic bearing to the station
~ magnetic bearing from the station | C'est le QDR.
~ true bearing from the station | C'est le QTE.
~ true bearing to the station | C'est le QUJ.
& rc4
v b | After 30 NM you are 2 NM off track. The track error angle is about:
+ 4°
~ 2° | On a oublié que 30 NM est la moitié de 60.
~ 1° | On a divisé au lieu de multiplier.
~ 8° | On a multiplié deux fois.
e Règle du soixantième : [[2 × 60|30]] = 4°.
& rc6
v b | Ground speed 140 kt on a 3° glide path. The required rate of descent is about:
+ 700 ft/min
~ 420 ft/min | On a multiplié par 3 au lieu de 5.
~ 1 400 ft/min | Le double.
~ 300 ft/min | C'est la perte en pieds par mille.
e Règle : vitesse sol × 5. Ici 140 × 5 = 700.
& rc9
v b | GBAS differs from SBAS because its corrections:
+ come from a station at the aerodrome by VHF data broadcast
~ come from geostationary satellites | C'est le SBAS.
~ cover a whole continent | C'est le SBAS.
~ are not usable for precision approach | Il permet la catégorie I et plus.
e GBAS : une station au sol de l'aérodrome. SBAS : des satellites, sur un continent.
& rc11
v b | The ILS glide path operates in the band:
+ UHF
~ VHF | C'est le localizer.
~ LF | C'est le NDB, avec la MF.
~ SHF | C'est le radar météo et le radioaltimètre.
e Le glide émet de 329 à 335 MHz, en UHF.
& rc12
v b | Which RNP APCH minima line gives vertical guidance from SBAS geometry, without barometric altitude?
+ LPV
~ LNAV | Pas de guidage vertical.
~ LNAV/VNAV with baro-VNAV | Le guidage vertical vient du baromètre.
~ LP | Guidage latéral amélioré, sans vertical.
`);
ATPL.bloc('cpl',String.raw`
& c07
v b | A thin layer of frost, rough like sandpaper, covers the upper wing. The main effect at take-off is:
+ lower maximum lift and a stall at a smaller angle of attack
~ only a small increase in mass | La masse est négligeable, pas la rugosité.
~ better adherence of the airflow | Elle décolle plus tôt.
~ a higher rate of climb in cold air | Le froid aide un peu, la gelée détruit l'aile.
e L'avertisseur de décrochage peut ne pas sonner à temps.
& c08
v b | Airspeed is indicating normally at 40 kt but then freezes during the take-off run, well before rotation. You:
+ stop the take-off
~ rotate at the usual distance | Tu partirais sans vitesse fiable.
~ use the GPS ground speed as airspeed | Le vent fausse la valeur.
~ tap the glass and continue | On perd de la piste.
e Contrôle « airspeed alive » : au moindre doute à basse vitesse, on s'arrête.
& c09
v b | After reducing the angle of attack in a stall recovery with a wing dropping, you should:
+ prevent further yaw with rudder, then level the wings once flying
~ use full aileron against the roll first | L'aileron baissé peut faire décrocher davantage.
~ raise the nose to stop the height loss | Tu redécroches.
~ close the throttle | On ajoute de la puissance en douceur.
e Le palonnier arrête le lacet, qui mène à la vrille. Les ailerons redeviennent efficaces une fois l'incidence réduite.
& c10
v b | In a spiral dive, why must you level the wings BEFORE pulling?
+ pulling while banked tightens the turn and raises the load factor
~ to keep the engine cool | Sans rapport.
~ to increase airspeed | On veut au contraire l'arrêter.
~ to reduce drag | Ce n'est pas la raison.
e Réduire, ailes à plat, puis ressource douce.
& c11
v b | In a level 60° bank turn, the load factor and the stall speed are:
+ 2 g and 1.41 times the wings-level stall speed
~ 1.41 g and 2 times the wings-level stall speed | Les deux valeurs sont échangées.
~ 1.15 g and 1.07 times | C'est à 30°.
~ 3 g and 1.73 times | C'est vers 70°.
e Facteur de charge = [[1|cos 60°]] = 2. Vitesse × racine de 2.
& c12
v b | Instrument flight: nose HIGH, speed falling rapidly. The recovery is:
+ add power, lower the nose, then level the wings
~ reduce power, level the wings, pull | C'est l'ordre pour un piqué.
~ pull and add power | Tu décroches.
~ wait for the autopilot | Il se déconnecte hors limites.
& c17
v b | Which situation should lead to a go-around in VMC on a light aircraft?
+ still not on speed, on path and configured by about 300 to 500 ft above ground
~ a small correction needed at 1 000 ft | Encore corrigeable.
~ a slight crosswind within limits | C'est normal.
~ another aircraft in the circuit behind you | Il s'adapte à toi.
e La valeur exacte est celle de ton école ou de ton manuel.
& c18
v b | In a crab approach, just before touchdown you must:
+ align the aircraft with the runway using rudder, and hold the wing into wind
~ keep the crab angle until touchdown | Forte charge latérale sur le train.
~ bank away from the wind | Tu serais emporté.
~ add full flaps | Trop tard pour changer de configuration.
& c20
v b | After an engine failure at 300 ft, turning back to the runway is normally rejected because:
+ height lost in the turn exceeds the height available, with a high stall risk
~ regulations always forbid it | C'est une question de physique et de choix.
~ the propeller cannot be feathered | Peu de monomoteurs en ont une, et ce n'est pas la raison.
~ the wind is always behind you | C'est un problème de plus, pas le principal.
e Plus de 180° de virage : il faut aussi revenir sur l'axe.
& c22
v b | With the alternator failed and only the battery left, you should first:
+ reduce the electrical load to what is needed
~ switch everything on to check | La batterie se vide plus vite.
~ cycle the alternator repeatedly | Un seul essai selon la check-list.
~ continue to destination as planned | On se pose tant qu'il reste de l'énergie.
e Compte 30 minutes ou moins selon l'état de la batterie.
& c24
v b | A VFR pilot loses the radio in good weather. The expected behaviour is to:
+ stay in VMC, land at the nearest suitable aerodrome and report
~ climb into cloud and follow an IFR route | Un VFR reste en VMC.
~ squawk 7700 and hold | Pas de détresse.
~ continue to a distant destination through a class C zone | Il faut le contact radio pour y entrer.
& c25
v b | The critical engine is the one whose failure:
+ gives the greatest loss of performance and control
~ stops the hydraulic pump | C'est une définition possible en système, pas ici.
~ happens most often | Aucune statistique dans la définition.
~ is on the right by convention | Avec deux hélices tournant à droite, c'est la gauche.
e Avec deux hélices tournant à droite vues de derrière, c'est le moteur gauche : le droit, resté seul, tire avec le plus grand bras de levier.
& c27
v b | Which action REDUCES VMCA?
+ banking a few degrees towards the live engine
~ keeping the wings exactly level | VMCA augmente de plusieurs noeuds.
~ moving the centre of gravity aft | Bras de levier du gouvernail plus court.
~ leaving the failed propeller windmilling | Plus de traînée et de lacet.
e De 5° au plus : au-delà, le dérapage et le décrochage menacent.
& c28
v b | The blue line on the airspeed indicator of a light twin marks:
+ VYSE, best rate of climb with one engine inoperative
~ VMCA, minimum control speed | C'est la ligne rouge.
~ VXSE, best angle with one engine inoperative | Elle n'est pas marquée.
~ VFE | C'est le haut de l'arc blanc.
& c33
v b | VFR in class D: separation from IFR traffic is provided by:
+ yourself, using traffic information from ATC
~ ATC, as in class C | En D, seuls les IFR sont séparés entre eux.
~ the IFR pilot only | Chacun regarde dehors.
~ nobody, and no information is given | L'information de trafic est due.
e Clairance obligatoire en D, mais pas de séparation avec les IFR.
& c36
v b | To REDUCE power with a constant speed propeller, you:
+ reduce manifold pressure first, then rpm
~ reduce rpm first, then manifold pressure | Forte admission à bas régime : contraintes.
~ reduce rpm only | On garde trop d'admission.
~ pull the mixture | C'est l'arrêt du moteur.
& c37
v b | On most light TWINS, loss of governor oil pressure moves the blades towards:
+ coarse pitch and feather
~ fine pitch | C'est le cas de la plupart des monomoteurs.
~ reverse | N'existe pas sur ces avions.
~ no change | Un ressort et des contrepoids agissent.
e Sur bimoteur, on veut une hélice en drapeau en cas de perte d'huile.
& c39
v b | Manoeuvring speed VA is 110 kt at maximum mass. At a lower mass it is:
+ lower
~ higher | La limite de charge est atteinte à plus basse vitesse, car l'avion est plus léger.
~ the same | Elle suit la racine de la masse.
~ equal to VNO | VNO est une autre limite.
& c40
v b | A centre of gravity near the FORWARD limit gives:
+ more stability, heavier controls and a longer take-off run
~ less stability and a flat spin risk | C'est vers l'arrière.
~ lower stall speed | La déportance de l'empennage augmente, la vitesse de décrochage aussi.
~ lower fuel consumption | La traînée de trim augmente.
e À l'avant : stable, lourd à cabrer, plus de déportance à l'empennage, donc décrochage plus rapide et consommation un peu plus forte.
& cc6
v b | In a MAYDAY message, what do you state immediately after your call sign?
+ the nature of the distress
~ your position | Elle vient après les intentions.
~ the number of persons | Utile, mais en fin de message.
~ your intentions | Elles suivent la nature.
e Ordre : station, indicatif, nature, intentions, position avec niveau et cap.
& cc9
v b | On a twin, VMCA becomes LOWER as altitude increases, for normally aspirated engines, because:
+ the live engine produces less thrust, so less yaw
~ the rudder becomes larger | Sa surface ne change pas.
~ the air is colder | L'effet vient de la puissance.
~ the stall speed decreases | La vitesse de décrochage indiquée reste presque la même.
e Danger : VMCA descend vers la vitesse de décrochage. Les deux peuvent se rejoindre.
& cc14
v b | Final reserve fuel for a non-commercial VFR flight by NIGHT in an aeroplane is:
+ 45 minutes
~ 30 minutes | C'est de jour.
~ 10 minutes | Vol local de jour en vue de l'aérodrome.
~ 60 minutes | Au-delà de la règle.
e De nuit, 45 minutes. De jour, 30 minutes, et 10 minutes pour un vol local en vue de l'aérodrome.
& cc16
v b | To clear a tree line just after take-off, the best climb speed is:
+ VX, best angle
~ VY, best rate | Plus de pieds par minute, mais plus loin.
~ VA | Vitesse de manoeuvre.
~ VNO | Beaucoup trop rapide.
`);
ATPL.bloc('031',String.raw`
& mb01
v b | Moving the centre of gravity AFT, within limits, makes the stall speed:
+ lower
~ higher | C'est l'effet d'un centrage avant.
~ the same | La charge de l'empennage change la portance à fournir.
~ equal to VMCA | Ce sont deux notions différentes.
e Moins de déportance à l'arrière : l'aile porte moins, donc décroche plus lentement.
& mb02
v b | The FORWARD centre of gravity limit is mainly set by:
+ the ability of the elevator to rotate, flare and trim
~ minimum longitudinal stability | C'est la limite arrière.
~ the strength of the nose wheel tyre only | La charge du train avant compte, mais n'est pas la raison générale.
~ passenger comfort | Aucun lien.
e Devant, l'avion est très stable, mais lourd à cabrer.
& mb04
v b | Which item is NOT part of the dry operating mass?
+ the usable fuel
~ the crew | Inclus.
~ the catering | Inclus.
~ the crew baggage | Inclus.
e DOM plus carburant de décollage donne la masse en opération. DOM plus charge donne la masse sans carburant.
& mb05
v b | You load more TRAFFIC while keeping the take-off mass constant by taking less fuel. Which limit may you exceed?
+ the maximum zero fuel mass
~ the maximum take-off mass | Elle est tenue constante ici.
~ the maximum taxi mass | Elle suit la masse au décollage.
~ none | La flexion de l'emplanture augmente.
e La charge remplace du carburant d'aile : la masse sans carburant augmente, et avec elle la flexion à l'emplanture.
& mb06
v b | The traffic load is limited by the take-off mass. Reducing the trip fuel by 1 000 kg allows, other limits permitting:
+ about 1 000 kg more traffic load
~ no more traffic load | C'est le cas quand la MZFM limite.
~ about 2 000 kg more traffic load | L'échange se fait kilo pour kilo.
~ less traffic load | On libère de la masse.
e Quand c'est la masse au décollage qui limite, chaque kilo de carburant en moins libère un kilo de charge.
& mb12
v b | LEMAC is 20 m from the datum and MAC is 4 m. The CG at 21 m is:
+ 25% MAC
~ 5% MAC | On a divisé par la distance totale.
~ 1% MAC | On a oublié de diviser par la corde.
~ 75% MAC | C'est la distance restante jusqu'au bord de fuite.
e [[21 − 20|4]] = 0,25.
& mb14
v b | 500 kg are moved 10 m aft on a 50 000 kg aeroplane. The CG moves aft by:
+ 0.10 m
~ 1.0 m | Une erreur de facteur 10.
~ 0.01 m | Une erreur de facteur 10 dans l'autre sens.
~ 10 m | C'est le déplacement du fret.
e [[500 × 10|50 000]] = 0,10 m.
& mb16
v b | A crate of 600 kg stands on a base of 2 m². The floor limit is 250 kg per m². You should:
+ place it on a spreader of at least 2.4 m²
~ load it as it is | 300 kg par m² dépassent la limite.
~ turn it on its smallest side | La pression augmente encore.
~ refuse it in all cases | Répartir la charge suffit.
e [[600|250]] = 2,4 m². Ajoute la masse de la palette.
& mb18
v b | The CG is further AFT than the crew believes. During the take-off run the aircraft may:
+ pitch up early, before VR, with light controls
~ refuse to rotate | C'est un centrage trop avant.
~ need more stick force | Moins, au contraire.
~ accelerate more slowly | L'accélération dépend de la masse et de la poussée.
e Risque de toucher de la queue et de décrochage.
& mc01
v b | Zero fuel mass minus dry operating mass equals:
+ the traffic load
~ the useful load | Elle contient aussi le carburant utilisable.
~ the take-off fuel | Il faut partir de la masse au décollage.
~ the landing mass | Elle est plus grande que la ZFM.
e ZFM = DOM + charge marchande. Donc ZFM − DOM = charge marchande.
`);
ATPL.bloc('032',String.raw`
& pf01
v b | TORA is 2 500 m, clearway 300 m, stopway 200 m. The TODA is:
+ 2 800 m
~ 2 700 m | C'est l'ASDA, avec le stopway.
~ 3 000 m | On n'additionne pas les deux.
~ 2 500 m | C'est la TORA.
e TODA = TORA + prolongement dégagé. ASDA = TORA + prolongement d'arrêt.
& pf03
v b | A class A jet needs 1 800 m to 35 ft on all engines and 1 950 m with an engine failure, dry runway. The take-off distance is:
+ 2 070 m
~ 1 950 m | C'est la plus petite des deux valeurs à comparer.
~ 1 800 m | Il faut la majorer de 15 %.
~ 2 243 m | On a majoré le cas avec panne, qui ne l'est pas.
e 1,15 × 1 800 = 2 070 m, plus grand que 1 950 m.
& pf04
v b | Choosing a LOWER V1 on a wet runway has the drawback that:
+ the height over the end of the runway after an engine failure may be only 15 ft
~ the stopping distance increases | Elle diminue, c'est le but.
~ VR must be reduced | VR ne change pas.
~ the all-engine distance increases | Elle ne dépend pas de V1.
e On continue plus longtemps avec un seul moteur : 15 ft au lieu de 35 sur piste mouillée.
& pf05
v b | Which change SHORTENS the take-off distance?
+ a lower temperature
~ a higher elevation | L'air est moins dense.
~ a tailwind | La vitesse sol au décollage augmente.
~ an uphill slope | La pesanteur freine l'avion.
e Air froid : densité plus forte, donc plus de poussée et une vitesse sol plus faible au décollage.
& pf06
v b | V1 is found to be HIGHER than VR. You must:
+ limit V1 to VR
~ increase VR to V1 without limit | On fixe V1 au plus à VR.
~ use both as calculated | V1 après la rotation n'a pas de sens.
~ ignore V1 | La décision reste nécessaire.
e On ne peut plus s'arrêter une fois la rotation commencée.
& pf09
v b | The assumed temperature method reduces take-off thrust mainly in order to:
+ reduce turbine temperature and engine wear
~ shorten the take-off distance | Elle s'allonge.
~ improve the climb gradient | Elle le réduit, dans les limites permises.
~ save fuel on the take-off itself | La consommation totale peut même augmenter un peu.
e La pleine poussée reste disponible à tout moment.
& pf10
v b | The second segment of the take-off path of a class A aeroplane starts when:
+ the landing gear is fully retracted
~ the aircraft reaches 35 ft | C'est le début du premier segment.
~ the flaps are retracted | C'est pendant le troisième segment.
~ thrust is reduced to maximum continuous | C'est le segment final.
e V2, volets de décollage, train rentré, jusqu'à 400 ft au moins.
& pf13
v b | A tailwind in the climb, compared with still air, gives over the ground:
+ a flatter gradient, with an unchanged rate of climb
~ a steeper gradient, with an unchanged rate of climb | C'est le vent de face.
~ a lower rate of climb | Un vent constant n'agit pas sur le taux.
~ no change at all | Les obstacles sont franchis plus bas.
e Même taux de montée, mais plus de distance parcourue au sol : la pente sol diminue.
& pf15
v b | With a strong HEADWIND, the speed for best ground range of a jet should be:
+ increased
~ reduced | C'est avec un vent arrière.
~ kept at VMD | VMD donne l'autonomie en durée.
~ kept at VMO | On consomme beaucoup trop.
e On passe moins de temps dans le vent contraire.
& pf17
v b | A jet cruising 4 000 ft ABOVE its optimum altitude has:
+ a higher fuel burn and a smaller buffet margin
~ a lower fuel burn | L'optimum est le meilleur des deux côtés.
~ a greater buffet margin | Elle se réduit en montant.
~ no change | L'écart est mesurable dès 2 000 ft.
e Au-dessus de l'optimum, l'incidence et la traînée augmentent, et la marge au buffet se réduit.
& pf18
v b | The speed close to VMD is used in the drift-down because it gives:
+ the lowest drag, so the flattest descent
~ the highest rate of descent | On veut l'inverse.
~ the lowest fuel flow of all engines | C'est un effet voisin, pas le but.
~ the shortest time to the aerodrome | On volerait plus vite s'il n'y avait pas d'obstacle.
& pf20
v b | A dry runway has an LDA of 2 000 m. At dispatch, a turbojet must need, from 50 ft to stop, no more than:
+ 1 200 m
~ 1 400 m | C'est 70 %, le facteur du turbopropulseur.
~ 1 740 m | C'est la correction de piste mouillée appliquée seule.
~ 2 000 m | Aucune marge.
e 60 % de 2 000 = 1 200 m.
v c | The same turbojet lands on a runway forecast WET. Compared with dry, the required LDA is multiplied by:
+ 1.15
~ 1.67 | C'est le facteur de piste sèche pour les turboréacteurs.
~ 1.43 | C'est le facteur de piste sèche pour les turbopropulseurs.
~ 1.05 | Trop faible.
e 115 % de la distance exigée sur piste sèche.
& pc04
v b | The forecast wind is a 10 kt TAILWIND. For take-off performance you use:
+ 15 kt tailwind
~ 5 kt tailwind | On a appliqué le facteur du vent de face.
~ 10 kt tailwind | Aucune marge.
~ no wind | On ignorerait un vent défavorable.
e 150 % du vent arrière, 50 % du vent de face.
& pc05
v b | Which runway condition code corresponds to "wet runway, water depth of 3 mm or less"?
+ 5
~ 6 | C'est la piste sèche.
~ 3 | Glissante mouillée, ou neige.
~ 1 | Glace.
e De 6, sèche, à 0, glace mouillée.
`);
ATPL.bloc('033',String.raw`
& fp01
v b | A jet plans a trip fuel of 2 000 kg. Holding consumption at 1 500 ft is 1 800 kg per hour. The contingency fuel is:
+ 150 kg
~ 100 kg | 5 % du délestage, plus petit que 5 minutes d'attente.
~ 250 kg | On a additionné les deux.
~ 900 kg | C'est une réserve finale de 30 minutes.
e 5 % : 100 kg. 5 minutes : [[1 800|12]] = 150 kg. On garde la plus grande.
& fp02
v b | The final reserve fuel of a PISTON aeroplane, IFR commercial flight, is:
+ 45 minutes
~ 30 minutes | C'est la turbine.
~ 15 minutes | C'est du carburant additionnel sans dégagement.
~ 60 minutes | Au-delà de la règle.
e Pistons : 45 minutes. Turbine : 30 minutes à 1 500 ft.
& fp03
v b | You calculate that you will land with LESS than final reserve fuel at the nearest suitable aerodrome. You must declare:
+ MAYDAY MAYDAY MAYDAY FUEL
~ MINIMUM FUEL | C'est l'étape d'avant, quand un délai de plus serait de trop.
~ PAN PAN FUEL | Cette expression n'est pas dans la règle.
~ nothing until the low level light | Trop tard.
e Se poser avec moins que la réserve finale est une détresse. MINIMUM FUEL était l'étape précédente.
& fp05
v b | Additional fuel protects mainly against:
+ an engine failure or depressurisation at the critical point
~ unexpected winds | C'est la contingence.
~ delays at destination known to the commander | C'est du carburant extra ou discrétionnaire.
~ taxi delays | C'est le carburant de roulage.
e Il doit permettre de descendre, de rejoindre un aérodrome, d'attendre 15 minutes à 1 500 ft et de se poser.
& fp08
v b | IFR, magnetic track 270°, RVSM airspace. Which level is correct?
+ FL360
~ FL350 | Impair, donc vers l'est.
~ FL370 | Impair, donc vers l'est.
~ FL330 | Impair, donc vers l'est.
& fp10
v b | Grid MORA figures on a chart read "10 4". This means:
+ 10 400 ft
~ 1 040 ft | On a perdu un zéro.
~ 10 004 ft | Le second chiffre est en centaines.
~ FL104 | C'est une altitude, pas un niveau.
e Milliers puis centaines de pieds.
& fp11
v b | Item 8 shows "Z". The flight:
+ starts under VFR and then changes to IFR
~ starts under IFR and then changes to VFR | C'est Y.
~ is entirely IFR | C'est I.
~ is entirely VFR | C'est V.
& fp12
v b | How do you write Mach 0.78 at FL370 in item 15?
+ M078F370
~ N0780F370 | N annonce une vitesse en noeuds.
~ M78FL370 | Trois chiffres après M, et F seul.
~ K078F370 | K annonce des kilomètres par heure.
e M et trois chiffres pour le Mach, F et trois chiffres pour le niveau.
& fp14
v b | A non-regulated controlled flight, filed on the ground, normally needs its plan submitted at least:
+ 60 minutes before departure
~ 10 minutes before departure | C'est le délai en vol avant d'entrer dans l'espace.
~ 24 hours before departure | Aucune règle ne le demande.
~ 30 minutes before departure | C'est le retard à partir duquel on corrige.
e 60 minutes avant le départ au sol. Avec régulation du trafic, 3 heures avant l'EOBT.
& fp19
v b | You plan 90 kt ground speed but fly 24 NM in 20 minutes. Your actual ground speed is:
+ 72 kt
~ 80 kt | On a divisé par 18 minutes.
~ 90 kt | C'est la valeur prévue.
~ 120 kt | Erreur de sens : tu es en retard.
e [[24 × 60|20]] = 72 kt.
& fp21
v b | With a HEADWIND from A to B, the point of equal time is:
+ closer to B than the midpoint
~ closer to A than the midpoint | C'est avec un vent arrière.
~ exactly at the midpoint | Seulement sans vent.
~ dependent on the fuel on board | Le carburant fixe le PSR.
e Le PET se déplace face au vent.
& fp22
v b | Which change moves the point of safe return FARTHER from departure?
+ more endurance
~ a steady tailwind outbound | Tout vent constant le rapproche.
~ a steady headwind outbound | Tout vent constant le rapproche.
~ a higher fuel flow at the same speed | L'endurance diminue.
e Plus d'endurance, donc plus de temps à partager entre l'aller et le retour. Un vent constant réduit toujours la distance.
& fc02
v b | A 3% contingency instead of 5% requires in particular:
+ a fuel en-route alternate located in a defined circle
~ a second commander | Aucun lien.
~ a flight shorter than 1 hour | Le gain n'existerait pas sur un vol court.
~ a destination with two runways | C'est une condition pour partir sans dégagement.
e L'aérodrome en route doit se trouver dans un cercle placé sur la route, d'un rayon de 20 % de la distance totale.
& fc03
v b | On a controlled flight your estimate for the next reporting point changes by 4 minutes. You should:
+ inform ATC
~ say nothing, as the limit is 5 minutes | La limite est de 2 minutes.
~ change speed to recover the time without telling anyone | Un changement de vitesse se signale aussi.
~ squawk 7600 | La radio fonctionne.
e Au-delà de 2 minutes d'écart, on prévient l'ATC : il sépare les avions sur ces estimées.
`);
