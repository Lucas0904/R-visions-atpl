// 061 Navigation générale : questions, exercices et leçons.
ATPL.subject('061','Navigation générale','General navigation',135,55,{
'01':'Terre, direction et distance','02':'Vol à vue et estime','03':'Orthodromie et loxodromie','04':'Cartes et projections','05':'Temps'});
{
const{ri,pick,n,fr,shuf,uniq}=ATPL.h,{T:t0,L:l0,badge,plane,pad}=ATPL.fig,I='#1d1a16',B='#1c5fc4',R='#c0251b',V='#2a7a3b',rad=Math.PI/180,G=(...a)=>ATPL.gen('061',...a);
const T=(x,y,s,o={})=>t0(x,y,s,{f:I,s:12,...o}),L=(a,b,c=I,w=2,x='')=>l0(a,b,c,w,x),D='stroke-dasharray="6 5"';
const S=(w,h,b,l,x='')=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="max-width:520px" ${x}><rect width="${w}" height="${h}" rx="12" fill="#f6f1e4"/>${b}</svg>`;
const A=(a,b,c,w=3)=>{const g=Math.atan2(b[1]-a[1],b[0]-a[0]),h=d=>[(b[0]-11*Math.cos(g+d)).toFixed(1),(b[1]-11*Math.sin(g+d)).toFixed(1)];return L(a,b,c,w)+`<path d="M${b}L${h(.45)}L${h(-.45)}Z" fill="${c}"/>`};
const nm=x=>((x%360)+360)%360||360,z=x=>pad(x);
G('gnv1','02','img','Triangle des vitesses',()=>{const N={A:['heading and TAS vector','ce que fait l\'avion dans l\'air'],B:['track and ground speed vector','ce que fait l\'avion par rapport au sol'],C:['wind vector','ce que fait l\'air par rapport au sol']},k=pick([...'ABC']);
 return{fig:S(360,250,`${A([50,220],[270,60],B)}${A([270,60],[320,140],V)}${A([50,220],[320,140],R)}${badge('A',150,130)}${badge('B',196,196)}${badge('C',312,90)}`,'Triangle of velocities'),q:`Which side is the ${N[k][0]}?`,letters:[...'ABC'],ok:k,ex:`${k} : ${N[k][1]}. Le vecteur sol est la somme du vecteur air et du vecteur vent.`}});
const X=lo=>40+lo*40,Y=la=>300-(la-47)*70;
const grid=S(340,330,`${[0,1,2,3,4,5,6,7].map(i=>L([X(i),20],[X(i),300],'#b9ad93',1.2)+T(X(i),318,i+'°E',{s:11})).join('')}${[47,48,49,50,51].map(a=>L([40,Y(a)],[320,Y(a)],'#b9ad93',1.2)+T(34,Y(a)+4,a+'°N',{s:11,a:'end'})).join('')}`,'Latitude and longitude grid','data-tap="1"');
G('gnv2','01','img','Placer une position',()=>{const a=ri(47,50),am=pick([15,30,45]),o=ri(0,6),om=pick([15,30,45]),x=X(o+om/60),y=Y(a+am/60);return{fig:grid,q:`Touch the position ${a}°${am}'N 00${o}°${om}'E.`,tap:[x,y,15],after:grid.replace('</svg>',`<circle cx="${x}" cy="${y}" r="8" fill="#1c8c3c" stroke="#fff" stroke-width="2.5"/></svg>`),ex:`Latitude : entre ${a}° et ${a+1}°, aux ${am} minutes, soit ${am===30?'la moitié':am===15?'le quart':'les trois quarts'} de l'intervalle vers le nord. Longitude : même méthode entre ${o}° et ${o+1}°, vers l'est.`}});
G('gnv3','03','img','Orthodromie et loxodromie sur Mercator',()=>{const nh=pick([1,0]),N={A:'great circle',B:'rhumb line'},k=pick(['A','B']);const y=nh?120:120,c=nh?40:200;
 return{fig:S(380,240,`${[60,120,180,240,300,360].map(x=>L([x,20],[x,210],'#cfc6b0',1)).join('')}${L([20,nh?215:25],[370,nh?215:25],V,2.5)}${T(366,nh?208:42,'Equator',{a:'end',f:V})}<path d="M70 ${y}Q200 ${c} 330 ${y}" fill="none" stroke="${R}" stroke-width="3"/>${L([70,y],[330,y],B,3)}<circle cx="70" cy="${y}" r="5"/><circle cx="330" cy="${y}" r="5"/>${badge('A',200,nh?80:160)}${badge('B',200,y)}`,'Two tracks on a Mercator chart'),q:`Mercator chart, ${nh?'northern':'southern'} hemisphere. Which line is the ${N[k]}?`,letters:['A','B'],ok:k,ex:`${k} : ${k==='A'?'l\'orthodromie, bombée vers le pôle, concave vers l\'équateur':'la loxodromie, droite car elle coupe tous les méridiens sous le même angle'}.`}});
G('gnv4','01','calc','Du cap vrai au cap compas',()=>{const t=ri(20,340,5),v=ri(-15,15)||6,d=ri(-4,4)||2,r=nm(t-v-d);return{q:`True heading ${z(t)}°, variation ${Math.abs(v)}°${v>0?'E':'W'}, deviation ${Math.abs(d)}°${d>0?'E':'W'}. What is the compass heading?`,num:r,tol:.6,unit:'°',ex:`Cap magnétique : ${t} ${v>0?'−':'+'} ${Math.abs(v)} = ${z(t-v)}° (déclinaison ${v>0?'est, on retire':'ouest, on ajoute'}).\nCap compas : ${nm(t-v)} ${d>0?'−':'+'} ${Math.abs(d)} = ${z(r)}° (déviation ${d>0?'est, on retire':'ouest, on ajoute'}).`}});
G('gnv5','02','calc','Dérive et cap à tenir',()=>{const tr=ri(10,350,10),t=ri(100,200,10),w=ri(15,35,5),a=pick([30,45,60,90,-30,-45,-60,-90]),dc=Math.asin(w*Math.sin(a*rad)/t)/rad,h=nm(tr+dc);return{q:`Track ${z(tr)}°T, TAS ${t} kt, wind ${z(tr+a)}°T / ${w} kt. What true heading is required?`,num:h,tol:1.5,unit:'°',ex:`Angle entre le vent et la route : ${Math.abs(a)}° à ${a>0?'droite':'gauche'}.\nVent traversier : ${w} × sin ${Math.abs(a)}° = ${fr(Math.abs(w*Math.sin(a*rad)))} kt.\nCorrection : [[${fr(Math.abs(w*Math.sin(a*rad)))} × 60|${t}]] ≈ ${fr(Math.abs(dc),0)}° vers le vent, donc à ${a>0?'droite':'gauche'}.\nCap : ${z(tr)} ${a>0?'+':'−'} ${fr(Math.abs(dc),0)} = ${z(h)}°.`}});
G('gnv6','02','calc','Vitesse sol',()=>{const t=ri(120,460,20),w=ri(20,60,10),a=pick([0,30,60,120,150,180]),xc=w*Math.sin(a*rad),g=Math.sqrt(t*t-xc*xc)-w*Math.cos(a*rad);return{q:`Track 360°T, TAS ${t} kt, wind ${z(a)}°T / ${w} kt. What is the ground speed?`,num:g,tol:3,unit:'kt',ex:`Composante le long de la route : ${w} × cos ${a}° = ${fr(w*Math.cos(a*rad)).replace('−','')} kt, ${Math.cos(a*rad)>0?'de face':'arrière'}.\nEffet de la correction de dérive : √(${t}² − ${fr(xc)}²) = ${fr(Math.sqrt(t*t-xc*xc))} kt.\nVitesse sol : ${fr(Math.sqrt(t*t-xc*xc))} ${Math.cos(a*rad)>0?'−':'+'} ${fr(Math.abs(w*Math.cos(a*rad)))} = ${n(g)} kt.`}});
G('gnv7','01','calc','Départ entre deux méridiens',()=>{const la=pick([30,45,60]),d=ri(2,12),v=d*60*Math.cos(la*rad);return{q:`Two points are on the parallel ${la}°N, ${d}° of longitude apart. What is the distance between them along the parallel?`,num:v,tol:v*.015+1,unit:'NM',ex:`À l'équateur : ${d} × 60 = ${d*60} NM.\nCosinus de la latitude : cos ${la}° = ${fr(Math.cos(la*rad),3)}.\nDistance : ${d*60} × ${fr(Math.cos(la*rad),3)} = ${n(v)} NM.`}});
G('gnv8','03','calc','Convergence des méridiens',()=>{const la=ri(30,60,5),d=ri(10,40,5),v=d*Math.sin(la*rad);return{q:`Two points at mean latitude ${la}°N are ${d}° of longitude apart. What is the convergency?`,num:v,tol:.6,unit:'°',ex:`Convergence = différence de longitude × sin(latitude moyenne).\nsin ${la}° = ${fr(Math.sin(la*rad),3)}.\nConvergence : ${d} × ${fr(Math.sin(la*rad),3)} = ${fr(v)}°.\nAngle de conversion, moitié de la convergence : ${fr(v/2)}°.`}});
G('gnv9','04','calc','Échelle d\'une carte',()=>{const sc=pick([250000,500000,1000000,2000000]),c=ri(6,24),v=c*sc/185200;return{q:`On a 1:${n(sc)} chart, the distance between two points is ${c} cm. What is the ground distance?`,num:v,tol:v*.015+.1,unit:'NM',ex:`Distance au sol : ${c} × ${n(sc)} = ${n(c*sc)} cm.\nEn kilomètres : ${fr(c*sc/1e5)} km.\nEn milles : [[${fr(c*sc/1e5)}|1,852]] = ${fr(v)} NM.`}});
G('gnv10','05','calc','Longitude et temps',()=>{const lo=ri(15,165,5),e=pick([1,-1]),v=lo*4;return{q:`What is the difference in minutes between UTC and local mean time at longitude ${lo}°${e>0?'E':'W'}?`,num:v,tol:.5,unit:'min',ex:`La Terre tourne de 360° en 24 h, soit 1° en 4 minutes.\n${lo} × 4 = ${v} min, soit ${Math.floor(v/60)} h ${v%60} min.\nÀ l'${e>0?'est, l\'heure locale est en avance sur UTC':'ouest, l\'heure locale est en retard sur UTC'}.`}});
G('gnv11','02','calc','Correction de route, règle du 60',()=>{const d=pick([20,30,40,60]),e=ri(1,5),r=pick([30,40,60]),v=e*60/d+e*60/r;return{q:`After ${d} NM you are ${e} NM right of track. ${r} NM remain to the destination. By how many degrees must you turn left to fly directly to the destination?`,num:v,tol:.7,unit:'°',ex:`Erreur de route : [[${e} × 60|${d}]] = ${fr(e*60/d)}°.\nAngle de rejointe : [[${e} × 60|${r}]] = ${fr(e*60/r)}°.\nVirage total : ${fr(e*60/d)} + ${fr(e*60/r)} = ${fr(v)}° à gauche.`}});
}
ATPL.bloc('061',String.raw`
# nv01 | 01 | One nautical mile corresponds to:
+ one minute of arc along a meridian
~ one minute of arc along any parallel | Vrai seulement à l'équateur. À 60° de latitude, une minute de longitude ne fait plus qu'un demi-mille.
~ one degree of latitude | Un degré de latitude fait 60 NM.
~ one second of arc along the equator | Une seconde d'arc fait environ 31 m.
e 1 NM = 1 852 m, 1° de latitude = 60 NM.
? La latitude se mesure le long d'un méridien, qui est un grand cercle. L'échelle des latitudes, au bord de la carte, sert donc de règle graduée en milles.
= Circonférence : 360 × 60 = 21 600 NM, soit 40 003 km. [[40 003 km|21 600]] = 1,852 km.
! Mesure toujours une distance sur l'échelle des latitudes, à la hauteur de ta route.
v b | The great circle distance between 40°N 010°E and 52°N 010°E is:
+ 720 NM
~ 12 NM | Il manque le facteur 60 : 12 degrés, pas 12 minutes.
~ 720 km | Le chiffre est juste, mais l'unité est le mille marin.
~ 1 200 NM | Un degré vaut 60 NM, pas 100.
# nv02 | 01 | One degree of longitude at 60°N measures:
+ 30 NM
~ 60 NM | C'est la valeur à l'équateur.
~ 52 NM | C'est 60 × cos 30° : la valeur à 30°N.
~ 15 NM | Il faudrait être à 75,5° de latitude.
e Départ = 60 × cos(latitude).
= Le rayon d'un parallèle vaut R × cos(latitude). Sa longueur, et celle d'un degré, diminuent dans la même proportion : 60 × cos 60° = 30 NM.
? Les méridiens se rejoignent aux pôles. Plus on monte en latitude, plus ils sont serrés.
! 0° : 60. 30° : 52. 45° : 42. 60° : 30 NM.
v b | An aircraft flies due west along the parallel 60°N at a ground speed of 450 kt. Its longitude changes in one hour by:
+ 15°
~ 7.5° | C'est la valeur à l'équateur, où un degré fait 60 NM.
~ 30° | Il faudrait 900 kt.
~ 8.7° | C'est la valeur à 30°N.
# nv03 | 01 | Magnetic variation is the angle between:
+ true north and magnetic north
~ magnetic north and compass north | C'est la déviation, propre à chaque avion.
~ true north and grid north | C'est la convergence de la grille.
~ the horizontal and the total magnetic field | C'est l'inclinaison magnétique.
e Est : le nord magnétique est à droite du nord vrai.
? Le pôle magnétique ne coïncide pas avec le pôle géographique, et il se déplace. Les lignes d'égale déclinaison sont les isogones. La déclinaison d'une piste peut changer son numéro après quelques années.
! « Variation east, magnetic least » : à l'est, le cap magnétique est plus petit que le vrai. « West, best » : à l'ouest, il est plus grand.
v b | The true course is 085° and the variation is 7°E. The magnetic course is:
+ 078°
~ 092° | On ajoute la déclinaison seulement quand elle est à l'ouest.
~ 085° | Vrai uniquement sur la ligne agone.
~ 071° | La déclinaison a été retirée deux fois.
v c | A line joining points of equal magnetic variation is:
+ an isogonal
~ an isocline | Elle joint les points d'égale inclinaison magnétique.
~ an isobar | Elle joint les points d'égale pression.
~ an isotach | Elle joint les points d'égale vitesse de vent.
# nv04 | 01 | Compass deviation in an aircraft:
+ changes with heading and is recorded on a correction card
~ is the same for all aircraft at a given place | C'est la déclinaison qui dépend du lieu.
~ depends only on latitude | La latitude change l'inclinaison, mais la déviation vient des masses magnétiques de bord.
~ is removed by setting the QNH | Le calage altimétrique n'a aucun effet magnétique.
e Elle vient des aciers et des circuits électriques de l'avion.
? Le champ de l'avion tourne avec lui. Selon le cap, il s'ajoute au champ terrestre ou le dévie d'un côté. On compense, puis on note l'erreur restante cap par cap.
! Vrai, déclinaison, magnétique, déviation, compas. Refais la compensation après un gros travail de maintenance ou un foudroiement.
v b | Magnetic heading 134°, compass heading 137°. The deviation is:
+ 3°W
~ 3°E | À l'est, le cap compas serait plus petit que le cap magnétique.
~ 6°W | L'écart entre les deux valeurs est de 3°.
~ 0° | Les deux caps seraient égaux.
# nv05 | 02 | The drift angle is the angle between:
+ the heading and the track
~ the track required and the track made good | C'est l'erreur de route.
~ the heading and the wind direction | Cet angle sert au calcul, mais n'est pas la dérive.
~ true north and the track | C'est la route vraie elle-même.
e Vent de gauche : dérive à droite.
? L'avion avance dans une masse d'air qui se déplace. Son cap est sa direction dans l'air, sa route est sa direction au sol. La dérive se mesure du cap vers la route.
= Dérive ≈ [[vent traversier × 60|TAS]], valable pour les petits angles.
! Correction de dérive : même valeur, vers le vent.
v b | Heading 270°, track made good 262°. The drift is:
+ 8° left
~ 8° right | La route est plus petite que le cap : l'avion part à gauche.
~ 8° left, with wind from the left | L'angle est juste, mais un vent de gauche pousserait à droite.
~ zero | Cap et route seraient égaux.
v c | In flight at TAS 120 kt with a crosswind component of 20 kt, the drift is about:
+ 10°
~ 20° | Ce serait vrai avec une TAS de 60 kt.
~ 6° | Il faudrait 12 kt de vent traversier.
~ 3° | Il faudrait 6 kt de vent traversier.
# nv06 | 02 | An aircraft flies 60 NM and finds itself 4 NM left of track. The track error is:
+ 4° left
~ 8° left | C'est l'angle après 30 NM seulement.
~ 2° left | C'est l'angle après 120 NM.
~ 15° left | Tu as divisé 60 par 4 : il faut l'inverse.
e Un écart de 1 NM à 60 NM fait environ 1°.
@ soixante
= Un arc de 1° à 60 NM mesure [[2 × π × 60|360]] = 1,05 NM. D'où la règle : angle ≈ [[écart × 60|distance]].
? L'erreur reste sous 5 % jusqu'à 25° environ.
! Pour reprendre la route en une distance égale, corrige du double de l'erreur.
v b | After 40 NM you are 2 NM right of track, with 60 NM to go. To reach the destination directly, turn left by:
+ 5°
~ 3° | C'est seulement l'erreur de route : tu volerais parallèle à la route prévue.
~ 2° | C'est seulement l'angle de rejointe.
~ 10° | C'est le double de ce qu'il faut.
# nv07 | 02 | An outbound leg is flown with a tailwind and the same leg is flown back with an equal headwind. Compared with still air, the total time is:
+ longer
~ the same | On passe plus de temps dans le vent de face que dans le vent arrière : pas de compensation.
~ shorter | Il faudrait gagner plus à l'aller que ce qu'on perd au retour.
~ longer only if the wind exceeds half the TAS | L'effet existe pour tout vent, il est seulement plus faible par vent léger.
e À 100 kt avec 20 kt de vent : +4 %.
= Temps total = [[D|V + w]] + [[D|V − w]] = [[2 × D × V|V² − w²]]. Le dénominateur est toujours plus petit que V².
! Un vent constant allonge toujours un aller et retour, même s'il est de travers.
v b | TAS 100 kt, 20 kt tailwind out and 20 kt headwind back, 120 NM each way. The total time is:
+ 2 h 30 min
~ 2 h 24 min | C'est le temps sans vent.
~ 2 h 00 min | C'est le double de l'aller seul.
~ 3 h 00 min | C'est le double du retour seul.
# nv08 | 02 | You become uncertain of position on a VFR flight. The best first step is to:
+ note the time, hold heading and compute the most probable position from the last fix
~ descend to read place names | Tu perds la vue d'ensemble, la portée radio et la marge sur les obstacles.
~ turn back at once, estimating the heading by eye | Changer de cap détruit la seule information fiable que tu as.
~ circle until a feature is recognised | Le temps et le carburant passent, et le vent déplace ton cercle.
e Zone d'incertitude : environ 10 % de la distance depuis le dernier point sûr.
? Un cap et un temps connus limitent la zone où tu peux être. Tu cherches ensuite un repère linéaire et long, comme une côte ou une autoroute, que tu ne peux pas manquer.
! Cap, heure, estime, repère linéaire, puis aide radio ou contrôle : 121,5 MHz si besoin. Demande tôt.
v b | When lost in VFR, the most useful type of ground feature to look for is:
+ a long linear feature crossing your track, such as a coast or motorway
~ a small isolated village | Beaucoup de villages se ressemblent.
~ a single farm building | Il ne figure pas sur la carte.
~ a cloud shadow | Elle se déplace et ressemble à un lac ou à une forêt.
# nv09 | 03 | A great circle track, unlike a rhumb line:
+ is the shortest path between two points on the sphere
~ crosses all meridians at the same angle | C'est la définition de la loxodromie.
~ is always longer than the rhumb line | Elle est toujours plus courte, ou égale sur un méridien et à l'équateur.
~ is a straight line on a Mercator chart | C'est la loxodromie qui y est droite.
e La direction change en permanence, sauf sur un méridien ou à l'équateur.
? L'orthodromie est l'intersection de la sphère et d'un plan passant par le centre. Elle coupe les méridiens sous un angle variable, car ceux-ci convergent. Suivre un cap constant impose donc une trajectoire plus longue.
! Écart faible près de l'équateur ou sur des routes nord-sud, fort sur des routes est-ouest à haute latitude.
v b | Between two points at the same northern latitude, the great circle lies:
+ closer to the North Pole than the rhumb line
~ closer to the equator than the rhumb line | C'est l'inverse : elle passe du côté du pôle.
~ exactly along the parallel | Un parallèle est une loxodromie, pas un grand cercle, sauf l'équateur.
~ at a constant distance from the parallel | L'écart est nul aux extrémités et maximal au milieu.
v c | A rhumb line and a great circle coincide:
+ along the equator and along any meridian
~ along any parallel | Seul l'équateur est à la fois un parallèle et un grand cercle.
~ only at the poles | Une route est une ligne, pas un point.
~ along the 45th parallel | Aucune propriété particulière de ce type à 45°.
# nv10 | 03 | The convergency between two meridians is:
+ the difference in longitude multiplied by the sine of the mean latitude
~ the difference in longitude multiplied by the cosine of the mean latitude | Elle serait maximale à l'équateur, où les méridiens sont parallèles.
~ half the difference in longitude | Vrai seulement à 30° de latitude.
~ the difference in latitude multiplied by the sine of the longitude | L'angle entre deux méridiens ne dépend pas de la différence de latitude.
e Nulle à l'équateur, égale à la différence de longitude aux pôles.
? Les méridiens sont parallèles à l'équateur et se croisent au pôle. L'angle entre eux grandit avec la latitude, comme son sinus.
- Angle de conversion : moitié de la convergence. C'est l'angle entre l'orthodromie et la loxodromie aux extrémités.
! Convergence = Δ longitude × sin(latitude). Le changement de direction de l'orthodromie entre deux points est égal à la convergence.
v b | The initial great circle track from A to B is 070°T in the northern hemisphere, and the convergency is 20°. The great circle track arriving at B is:
+ 090°T
~ 050°T | Vers l'est dans l'hémisphère nord, la route augmente.
~ 080°T | C'est la loxodromie, à mi-chemin.
~ 070°T | Elle serait constante sur une loxodromie, pas sur une orthodromie.
v c | The great circle track at A is 060°T, the conversion angle is 8°, northern hemisphere, eastbound. The rhumb line track is:
+ 068°T
~ 052°T | L'orthodromie part plus au nord que la loxodromie, donc avec un angle plus petit.
~ 076°T | C'est la route de l'orthodromie à l'arrivée.
~ 060°T | Les deux ne sont égales qu'au milieu du trajet.
# nv11 | 04 | On a direct Mercator chart, a straight line represents:
+ a rhumb line
~ a great circle | Seulement l'équateur et les méridiens y sont droits parmi les grands cercles.
~ a line of equal variation | Une isogone est une courbe irrégulière.
~ a parallel of origin | La notion appartient à la projection de Lambert.
e Méridiens parallèles : un angle constant donne une droite.
? La projection écarte les méridiens pour les rendre parallèles. Pour garder les angles, elle étire aussi l'échelle vers les pôles. Une route à cap constant devient une droite, mais les surfaces sont fausses.
= Échelle à la latitude φ = [[échelle à l'équateur|cos φ]].
! Mercator : loxodromie droite, orthodromie courbée vers le pôle, échelle croissante avec la latitude.
v b | The scale of a Mercator chart is 1:3 000 000 at the equator. At 60°N it is:
+ 1:1 500 000
~ 1:6 000 000 | L'échelle augmente vers les pôles, donc le dénominateur diminue.
~ 1:3 000 000 | Elle n'est constante que le long d'un parallèle.
~ 1:2 600 000 | C'est la valeur à 30°N.
# nv12 | 04 | On a Lambert conformal conic chart, a straight line is approximately:
+ a great circle
~ a rhumb line | La loxodromie y est courbe, concave vers le pôle.
~ a line of constant magnetic heading | La déclinaison change le long d'une droite.
~ a parallel of latitude | Les parallèles sont des arcs de cercle.
e D'où son emploi pour les cartes aéronautiques à moyenne latitude.
? Le cône coupe la Terre suivant deux parallèles standards. L'échelle y est exacte, un peu réduite entre les deux et agrandie à l'extérieur. Les méridiens sont des droites qui convergent.
- Constante du cône : sinus du parallèle d'origine. Elle donne la convergence de la carte pour 1° de longitude.
! Lambert : mesure la route au méridien du milieu, elle est proche de la loxodromie.
v b | On a Lambert chart, a rhumb line appears as a curve which is:
+ concave towards the nearer pole
~ concave towards the equator | C'est la forme de l'orthodromie sur une carte de Mercator.
~ a straight line | Une droite y représente presque un grand cercle.
~ a circle centred on the pole in all cases | Vrai seulement pour un parallèle.
v c | On a Lambert chart, the scale is exactly correct:
+ along the two standard parallels
~ along the parallel of origin | L'échelle y est minimale.
~ everywhere | Aucune projection plane n'y parvient.
~ along all the meridians | L'échelle change le long d'un méridien.
# nv13 | 04 | A conformal chart (orthomorphic) is one on which:
+ angles are correctly represented and the scale at a point is the same in all directions
~ areas are correctly represented everywhere | C'est une projection équivalente. Elle déforme les angles.
~ the scale is constant over the whole chart | Impossible, car une sphère ne se déplie pas sans déformation.
~ all great circles are straight lines | C'est la projection gnomonique, qui n'est pas conforme.
e Indispensable pour mesurer une route au rapporteur.
? Pour que les angles soient justes, parallèles et méridiens doivent se couper à 90°, et l'échelle doit grandir autant dans les deux sens en chaque point.
! Mercator, Lambert et stéréographique polaire sont conformes.
v b | For plotting tracks with a protractor, the essential property of a chart is:
+ conformality
~ equal area | Utile pour des statistiques, pas pour des angles.
~ constant scale | Aucune carte ne l'offre en tout point.
~ parallel meridians | Propre à Mercator, et non nécessaire.
# nv14 | 04 | On a polar stereographic chart, the chart convergency between two meridians is equal to:
+ the difference in longitude
~ zero | C'est le cas d'une Mercator, à méridiens parallèles.
~ half the difference in longitude | C'est la convergence terrestre à 30° de latitude.
~ the difference in longitude × cos(latitude) | Le cosinus sert au calcul du départ.
e Constante du cône égale à 1.
? Vus depuis le pôle, les méridiens rayonnent avec leur angle réel. Une orthodromie y est presque droite près du pôle.
? Près du pôle, la route vraie change trop vite pour être suivie. On utilise une grille : route de grille = route vraie corrigée de la longitude.
! Mercator : n = 0. Lambert : n = sinus du parallèle d'origine. Stéréographique polaire : n = 1.
v b | The constant of the cone (n) of a Mercator, a Lambert and a polar stereographic chart is respectively:
+ 0, between 0 and 1, and 1
~ 1, between 0 and 1, and 0 | L'ordre est inversé.
~ 0.5 for all three | Elle dépend du parallèle d'origine.
~ 1, 1 and 1 | Seule la projection polaire vaut 1.
# nv15 | 05 | The earth rotates through 1° of longitude in:
+ 4 minutes
~ 1 minute | Il lui faudrait seulement 6 heures pour un tour.
~ 15 minutes | 15 est le nombre de degrés par heure.
~ 60 minutes | Un tour durerait 15 jours.
e 360° en 24 h, soit 15° par heure.
= [[24 × 60 min|360]] = 4 min par degré. Et 1 minute d'arc correspond à 4 secondes.
? Le Soleil se lève plus tôt à l'est, donc l'heure locale moyenne y est en avance.
! « Longitude east, UTC least » : à l'est, UTC est plus petit que l'heure locale. « West, UTC best ».
v b | It is 1200 UTC. The local mean time at 045°W is:
+ 0900
~ 1500 | C'est l'heure locale à 45° est.
~ 1115 | 45 minutes correspondent à 11° environ, pas à 45°.
~ 0730 | L'écart est de 3 h, pas de 4 h 30.
v c | The LMT at 030°E is 0600. The UTC is:
+ 0400
~ 0800 | À l'est, l'heure locale est en avance : on retire.
~ 0530 | 30° représentent 2 heures.
~ 0600 | Les deux ne sont égales qu'au méridien de Greenwich.
# nv16 | 05 | Crossing the International Date Line from west to east, that is flying from Asia to America, the local date:
+ goes back by one day
~ goes forward by one day | C'est ce qui arrive en volant vers l'ouest.
~ does not change | La ligne de changement de date existe justement pour cela.
~ changes only at midnight UTC | Le changement est géographique et immédiat.
e UTC, lui, ne change pas.
? À l'ouest de la ligne, vers l'Asie, l'heure locale est en avance de 12 h sur UTC. À l'est, vers l'Amérique, elle est en retard de 12 h. L'écart total est de 24 h.
! Travaille toujours en UTC, et convertis seulement au départ et à l'arrivée.
v b | It is Monday 0200 UTC. At 165°W the local mean time is:
+ Sunday 1500
~ Monday 1300 | C'est l'heure à 165° est.
~ Monday 1500 | L'heure est juste, mais on recule sur la veille.
~ Sunday 0200 | 165° font 11 heures d'écart.
# nv17 | 05 | Civil twilight ends in the evening when the centre of the sun is:
+ 6° below the horizon
~ 0° 50' below the horizon | C'est le coucher du Soleil, réfraction et rayon solaire compris.
~ 12° below the horizon | C'est la fin du crépuscule nautique.
~ 18° below the horizon | C'est la fin du crépuscule astronomique.
e La nuit aéronautique SERA commence à la fin du crépuscule civil.
? À 6°, la lumière diffusée par l'atmosphère permet encore de distinguer l'horizon et les objets au sol. Au-delà, l'éclairage devient insuffisant pour la navigation à vue de jour.
? Près de l'équateur, le Soleil descend presque à la verticale : crépuscule court. À haute latitude, il descend en oblique : crépuscule long.
! Civil 6°, nautique 12°, astronomique 18°.
v b | The duration of civil twilight is shortest:
+ near the equator
~ near the poles | Le Soleil y rase l'horizon, le crépuscule peut durer des jours.
~ at 45° latitude | Elle y est déjà plus longue qu'à l'équateur.
~ at the same time everywhere on the solstice | Elle dépend toujours de la latitude.
# nv18 | 05 | The seasons on earth are caused by:
+ the inclination of the earth's axis to the plane of its orbit
~ the changing distance between the earth and the sun | La Terre est au plus près du Soleil début janvier, en plein hiver dans l'hémisphère nord.
~ the rotation of the earth on its axis | Elle crée le jour et la nuit.
~ the speed changes of the earth on its orbit | Elles modifient un peu la durée des saisons et l'équation du temps.
e Inclinaison d'environ 23,5°, d'où les tropiques et les cercles polaires.
? L'axe garde la même direction dans l'espace. En juin, l'hémisphère nord penche vers le Soleil : rayons plus directs et jours plus longs.
- Déclinaison du Soleil : latitude où il passe au zénith. Elle varie de 23,5° nord à 23,5° sud.
! Équinoxes : jour et nuit presque égaux partout. Solstices : écart maximal.
v b | At the December solstice, the sun is overhead at noon at:
+ 23.5°S
~ 23.5°N | C'est la situation du solstice de juin.
~ the equator | C'est la situation des équinoxes.
~ 66.5°S | Le Soleil n'est jamais au zénith au-delà des tropiques.
# nv19 | 01 | The earth is best described as:
+ an ellipsoid, slightly flattened at the poles
~ a perfect sphere | Bonne approximation, mais le rayon équatorial dépasse le rayon polaire d'environ 21 km.
~ an ellipsoid, slightly flattened at the equator | La rotation élargit l'équateur au contraire.
~ a cylinder in the navigation database | Le cylindre est une forme de projection, pas un modèle de la Terre.
e WGS 84 est le modèle utilisé par le GPS et les publications aéronautiques.
? La rotation repousse la matière vers l'équateur. L'aplatissement est d'environ une partie sur 298. Une minute de latitude mesure donc un peu plus aux pôles qu'à l'équateur, d'où une définition fixe du mille à 1 852 m.
! WGS 84 pour toutes les coordonnées. Un autre système peut décaler une position de plusieurs centaines de mètres.
v b | WGS 84 is:
+ the geodetic reference system used for GPS and aeronautical coordinates
~ a satellite constellation | La constellation est le GPS, qui utilise WGS 84.
~ a type of chart projection | Une projection représente l'ellipsoïde sur un plan.
~ an RNP navigation specification | Les spécifications PBN exigent WGS 84, mais ce sont deux choses.
# nv20 | 02 | At constant CAS, as altitude increases in the ISA, the time to fly a given distance in still air:
+ decreases, because TAS increases
~ increases, because the air is thinner | À CAS constante, l'air moins dense impose une TAS plus forte.
~ is unchanged, because CAS is constant | Le déplacement dépend de la TAS, pas de la CAS.
~ increases, because the Mach number increases | Un Mach plus élevé va avec une TAS plus élevée ici.
e TAS : environ +2 % par 1 000 ft au-dessus de la CAS.
= TAS ≈ [[CAS|√σ]], avec σ la densité relative. À 10 000 ft, σ = 0,74, donc TAS = 1,16 × CAS.
! Règle rapide : CAS + 2 % par 1 000 ft. 150 kt à 10 000 ft donnent environ 175 à 180 kt.
v b | CAS 120 kt at 10 000 ft in ISA conditions. The TAS is approximately:
+ 140 kt
~ 120 kt | Vrai au niveau de la mer en ISA.
~ 103 kt | La TAS serait inférieure à la CAS, ce qui n'arrive que dans un air plus dense que l'ISA au niveau de la mer.
~ 168 kt | Il faudrait être vers 21 000 ft.
# nv21 | 02 | In flight planning, the abbreviation TMG means:
+ the track actually flown over the ground
~ the heading corrected for deviation | C'est le cap magnétique.
~ the planned track drawn on the chart | C'est la route prévue, ou course.
~ the time measured at the gate | Aucun lien avec l'abréviation navigation.
e Track made good : route réellement suivie.
? L'écart entre route prévue et TMG est l'erreur de route. L'écart entre cap et TMG est la dérive réelle. Avec les deux, on calcule le vent réel, donc la suite du vol.
! Cap + dérive à droite = TMG. Cap − dérive à gauche = TMG.
v b | Heading 100°, drift 6° right. The track made good is:
+ 106°
~ 094° | Ce serait une dérive à gauche.
~ 100° | Sans dérive, la route égale le cap.
~ 112° | La dérive a été comptée deux fois.
# nv22 | 04 | On a 1:500 000 chart, 1 cm represents:
+ 5 km
~ 500 m | Il faudrait une échelle de 1:50 000.
~ 5 NM | L'échelle n'a pas d'unité : 500 000 cm font 5 km, soit 2,7 NM.
~ 50 km | Une erreur de virgule : 500 000 cm = 5 000 m.
e 500 000 cm = 5 000 m = 5 km.
= Distance au sol = distance carte × dénominateur, dans la même unité, puis conversion : 100 000 cm = 1 km.
? Une grande échelle a un petit dénominateur et montre plus de détails sur moins de terrain.
! 1:500 000 : 1 cm = 5 km. 1:1 000 000 : 1 cm = 10 km = 5,4 NM.
v b | Which chart has the largest scale?
+ 1:250 000
~ 1:500 000 | Un même terrain y est deux fois plus petit.
~ 1:1 000 000 | Un même terrain y est quatre fois plus petit.
~ 1:5 000 000 | C'est la plus petite échelle des quatre, pour la planification à longue distance.
# gnv1
@ composantes
? Vecteur air (cap et TAS) plus vecteur vent égale vecteur sol (route et vitesse sol). Le vent se dessine dans le sens où il souffle, donc à l'opposé de la direction annoncée.
! Trois vecteurs, six valeurs : quatre connues suffisent pour trouver les deux autres.
# gnv2
? La latitude se compte depuis l'équateur, la longitude depuis Greenwich. Un degré vaut 60 minutes, donc 30' est la moitié de l'intervalle.
! Attention aux formats : 48°30' = 48,5°. Une base FMS peut attendre des minutes décimales ou des secondes.
# gnv3
? Sur une carte de Mercator, un angle constant avec des méridiens parallèles donne une droite : la loxodromie. L'orthodromie passe plus près du pôle, donc bombe vers le haut au nord et vers le bas au sud.
! Droite = loxodromie. Courbe du côté du pôle = orthodromie.
# gnv4
= Cap vrai − déclinaison est = cap magnétique. Cap magnétique − déviation est = cap compas. Les valeurs ouest s'ajoutent.
? Une déclinaison est place le nord magnétique à droite du nord vrai. L'angle mesuré depuis ce nord est donc plus petit.
! Dans l'autre sens, du compas vers le vrai, tout s'inverse : est s'ajoute, ouest se retire.
# gnv5
@ composantes
= sin(correction) = [[vent × sin(angle)|TAS]]. Pour les petits angles : correction ≈ [[vent traversier × 60|TAS]].
? Le cap doit pointer un peu vers le vent, pour que la dérive ramène l'avion sur la route.
! Vent à droite de la route : cap plus grand. Vent à gauche : cap plus petit.
# gnv6
@ composantes
= Vitesse sol = TAS × cos(correction) − composante de face. Le premier terme vaut √(TAS² − traversier²).
? Même un vent plein travers réduit un peu la vitesse sol, car une partie de la TAS sert à compenser la dérive.
! Pour un calcul rapide avec une dérive sous 10°, ignore cet effet : il reste sous 1,5 %.
# gnv7
= Départ = Δ longitude en minutes × cos(latitude). Le parallèle est un cercle de rayon R × cos(latitude).
? Suivre le parallèle est une loxodromie. L'orthodromie entre les deux points est un peu plus courte.
! cos 60° = 0,5 : à 60° de latitude, tout est divisé par deux.
# gnv8
= Convergence = Δ longitude × sin(latitude moyenne). À l'équateur, le sinus est nul : méridiens parallèles.
? C'est aussi le changement de direction de l'orthodromie entre les deux méridiens. La moitié donne l'angle entre orthodromie et loxodromie à chaque extrémité.
! Hémisphère nord, vers l'est : la route de l'orthodromie augmente.
# gnv9
= Échelle = [[distance sur la carte|distance au sol]]. On multiplie donc la mesure par le dénominateur, puis on convertit : 1 NM = 185 200 cm.
? L'échelle change avec la latitude sur une carte de Mercator, et presque pas sur une Lambert dans la zone utile.
! Contrôle rapide : 1:500 000, 1 cm fait 2,7 NM.
# gnv10
= 360° en 1 440 minutes, donc 4 minutes par degré.
? L'heure moyenne locale suit la longitude exacte. L'heure légale est choisie par chaque pays et change souvent par heure entière.
! Est : ajoute à UTC pour obtenir l'heure locale. Ouest : retire.
# gnv11
@ soixante
= Erreur de route = [[écart × 60|distance parcourue]]. Angle de rejointe = [[écart × 60|distance restante]]. Leur somme est le virage à faire.
? Le premier angle rend ta route parallèle à la route prévue. Le second te ramène à la destination.
! Les deux angles s'ajoutent toujours. Une fois sur la route, ne retire que le second.
`);
