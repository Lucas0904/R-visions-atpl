// 010 Droit aérien : questions, exercices, dessins et leçons.
ATPL.subject('010','Droit aérien','Air law',60,44,{
'01':'Conventions et OACI','02':'Avion et licences','05':'Règles de l\'air','06':'Procédures aux instruments','07':'Services et espaces aériens','08':'Information aéronautique','09':'Aérodromes','11':'Recherche et sauvetage, sûreté','13':'Accidents'});
{
const{ri,pick,shuf}=ATPL.h,{T:t0,L:l0,badge}=ATPL.fig,I='#1d1a16',B='#1c5fc4',R='#c0251b',V='#2a7a3b',Y='#e8b90c',G=(...a)=>ATPL.gen('010',...a),p3=x=>String(((Math.round(x)-1)%360+360)%360+1).padStart(3,'0');
const T=(x,y,s,o={})=>t0(x,y,s,{f:I,s:12,...o}),L=(a,b,c=I,w=2,x='')=>l0(a,b,c,w,x);
const S=(h,b,l,w=400)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="max-width:560px"><rect width="${w}" height="${h}" rx="12" fill="#f6f1e4"/>${b}</svg>`;
const A=(a,b,c=I,w=3)=>{const g=Math.atan2(b[1]-a[1],b[0]-a[0]),h=d=>[(b[0]-10*Math.cos(g+d)).toFixed(1),(b[1]-10*Math.sin(g+d)).toFixed(1)];return L(a,b,c,w)+`<path d="M${b}L${h(.45)}L${h(-.45)}Z" fill="${c}"/>`};
const av=(x,y,h,c=B,s=1)=>`<g transform="translate(${x} ${y}) rotate(${h}) scale(${s})"><path d="M0-20C3-20 4-14 4-8L22 6V11L4 5L3 16L9 21V24L0 21L-9 24V21L-3 16L-4 5L-22 11V6L-4-8C-4-14-3-20 0-20Z" fill="${c}"/></g>`;
const gal=(l,ok)=>`<div class="gal">${l.map(([s,n])=>`<figure class="${ok&&n.startsWith(ok)?'on':''}">${s}<figcaption>${n}</figcaption></figure>`).join('')}</div>`;
// Signaux lumineux de la tour
const LUM={sg:['Steady green','#1f9d45',0],sr:['Steady red','#d3281c',0],fg:['Green flashes','#1f9d45',1],fr:['Red flashes','#d3281c',1],fw:['White flashes','#fffdf2',1]};
const SENS={sg:['Cleared to land','Cleared for take-off'],sr:['Give way to other aircraft and continue circling','Stop'],fg:['Return for landing','Cleared to taxi'],fr:['Aerodrome unsafe, do not land','Taxi clear of the landing area in use'],fw:['Land at this aerodrome and proceed to the apron','Return to the starting point on the aerodrome']};
const lum=(k,sol)=>{const[n,c,f]=LUM[k];return S(150,`<rect y="118" width="400" height="32" fill="#9aa07a"/><path d="M34 118V66h22v52z" fill="#c9bfa8" stroke="${I}" stroke-width="2"/><path d="M26 66l6-22h26l6 22z" fill="#bcd3dc" stroke="${I}" stroke-width="2"/>${sol?L([66,58],[300,106],c,7,f?'stroke-dasharray="16 14"':''):L([66,54],[296,42],c,7,f?'stroke-dasharray="16 14"':'')}${k==='fw'?(sol?L([66,63],[300,111],I,1):L([66,59],[296,47],I,1)):''}${sol?av(330,110,-90,B):av(330,40,-90,B)}${T(200,142,f?'Series of flashes':'Steady light',{b:1})}`,'Aerodrome control tower sending a light signal')};
G('gal1','05','img','Signal lumineux de la tour',()=>{const k=pick(Object.keys(LUM)),s=pick([0,1]),ok=SENS[k][s];return{fig:lum(k,s),q:`You are ${s?'on the ground':'in flight'} with a radio failure and see this signal directed at you. What does it mean?`,o:[ok,...shuf(Object.keys(LUM).filter(x=>x!==k).map(x=>SENS[x][s])).slice(0,3)],ex:`${LUM[k][0]} : en vol, « ${SENS[k][0]} » ; au sol, « ${SENS[k][1]} ».`}});
// Zone à signaux
const sq=(b,f=R)=>`<rect x="110" y="15" width="120" height="120" fill="${f}" stroke="${I}" stroke-width="2"/>`+b,za=b=>S(150,b,'Signal area panel',340);
const halt=(x)=>`<circle cx="125" cy="75" r="26" fill="#fff" stroke="${I}" stroke-width="2"/><circle cx="215" cy="75" r="26" fill="#fff" stroke="${I}" stroke-width="2"/><rect x="146" y="66" width="48" height="18" fill="#fff" stroke="${I}" stroke-width="2"/>${x?`<rect x="119" y="51" width="12" height="48" fill="${I}"/><rect x="209" y="51" width="12" height="48" fill="${I}"/>`:''}`;
const ZS={x:[()=>za(sq(L([115,20],[225,130],Y,16)+L([225,20],[115,130],Y,16))),'Landings are prohibited, and the prohibition may be prolonged','Carré rouge, deux diagonales jaunes : atterrissage interdit'],
u:[()=>za(sq(L([225,20],[115,130],Y,16))),'Take special precautions during approach and landing','Carré rouge, une diagonale jaune : précautions spéciales'],
h:[()=>za(halt(0)),'Land, take off and taxi on runways and taxiways only','Haltère blanc : tout sur pistes et voies de circulation'],
hb:[()=>za(halt(1)),'Land and take off on runways only, other manoeuvres may be off runways and taxiways','Haltère à barres noires : seuls atterrissage et décollage sur piste'],
c:[()=>za(sq(`<text x="170" y="112" text-anchor="middle" font-size="104" font-weight="700" font-family="sans-serif" fill="${I}">C</text>`,Y)),'Place where air traffic services can be reported to','C noir sur jaune : bureau de piste'],
g:[()=>za(`<path d="M117 20h16v47h74V20h16v47h30v16h-30v47h-16V83h-74v47h-16V83H87V67h30z" fill="#fff" stroke="${I}" stroke-width="2"/>`),'Glider flights are being performed outside the landing area','Double croix blanche : vols de planeurs']};
G('gal2','05','img','Panneaux de la zone à signaux',()=>{const k=pick(Object.keys(ZS)),z=ZS[k];return{fig:z[0](),q:'What does this ground signal, displayed in the signal area, mean?',o:[z[1],...shuf(Object.keys(ZS).filter(x=>x!==k).map(x=>ZS[x][1])).slice(0,3)],ex:`${z[2]}.`}});
// Priorité
G('gal3','05','img','Qui cède le passage',()=>{const h=pick([0,1]),c=pick(['aeroplane','glider','balloon']),bal=(x,y)=>`<circle cx="${x}" cy="${y-6}" r="17" fill="${V}"/><rect x="${x-5}" y="${y+16}" width="10" height="8" fill="${I}"/>`;
 // A monte vers le nord-est, l'autre arrive de sa droite ou de sa gauche.
 const droite=pick([true,false]),x=droite?320:80;const ok=c==='aeroplane'?(droite?'A':'B'):'A';
 return{fig:S(230,`${L([200,190],[200,60],B,2,'stroke-dasharray="6 5"')}${L([x,60],[200,60],V,2,'stroke-dasharray="6 5"')}${av(200,180,0,B)}${c==='balloon'?bal(x,60):av(x,60,droite?-90:90,V)}${badge('A',236,182)}${badge('B',x,104)}${T(200,24,`A : powered aeroplane.  B : ${c}. Same level`)}`,'Two aircraft on converging tracks'),q:'Which aircraft must give way?',letters:['A','B'],ok,ex:c==='aeroplane'?`Même catégorie : cède celui qui voit l'autre à sa droite. Ici ${ok}.`:`Un avion à moteur cède toujours à un ${c==='glider'?'planeur':'ballon'}, quel que soit le côté. A cède.`}});
// Entrées d'attente
const att=(tr,right,hd)=>{const g=`<g transform="translate(200 130) rotate(${tr})"><g transform="scale(${right?1:-1} 1)"><path d="M0 0V74A24 24 0 0 0 48 74V0A24 24 0 0 0 0 0Z" fill="none" stroke="${I}" stroke-width="3"/><path d="M0 28l-7 13h14z" fill="${I}"/><path d="M48 50l-7-13h14z" fill="${I}"/></g></g>`;
 const r=hd*Math.PI/180,s=Math.sin(r),c=Math.cos(r);return g+(hd==null?'':A([200-108*s,130+108*c],[200-14*s,130-14*-c],R,3.5))+`<circle cx="200" cy="130" r="6" fill="${B}"/>`};
G('gal4','06','img','Entrée dans l\'attente',()=>{const tr=ri(10,360,10),right=pick([true,true,false]),k=pick(['direct','parallel','offset']),s=right?1:-1,o=tr+180,d=k==='offset'?-ri(10,60,5):k==='parallel'?ri(10,100,5):pick([ri(120,280,10)]);const h=o+s*d,N={direct:'direct entry (sector 3)',parallel:'parallel entry (sector 1)',offset:'offset entry (sector 2)'};
 return{fig:S(260,`${att(tr,right,h)}${T(14,22,'N ↑',{a:'start',b:1})}${T(390,22,`Inbound track ${p3(tr)}°`,{a:'end'})}${T(390,40,`${right?'Right':'Left'}-hand turns`,{a:'end'})}${T(390,250,`Your heading ${p3(h)}°`,{a:'end',f:R,b:1})}`,'Holding pattern and arriving aircraft'),q:`You arrive at the holding fix on heading ${p3(h)}°. Which entry do you fly?`,o:[N[k],...Object.keys(N).filter(x=>x!==k).map(x=>N[x])],
 ex:`Éloignement : ${p3(tr)}° + 180° = ${p3(o)}°. Ton cap ${p3(h)}° ${k==='direct'?'n\'est dans aucun des deux secteurs de 70° et 110°, donc entrée directe : passe le repère et vire pour t\'éloigner':'en est à '+Math.abs(d)+'° à '+((d<0)?'gauche':'droite')+(k==='offset'?`, dans le secteur de 70°. Prends ${p3(o-s*30)}° pendant 1 minute, puis vire vers le rapprochement`:', dans le secteur de 110°. Vole parallèle à l\'éloignement, puis vire côté circuit pour revenir')}.`}});
// Niveaux de croisière
G('gal5','05','img','Niveau semi-circulaire',()=>{const v=pick([0,1]),tr=pick([ri(10,170,5),ri(185,355,5)]),e=tr<180,base=e?pick([50,70,90,110]):pick([60,80,100,120]),l=base+(v?5:0),w=[base+(v?0:5),base+10+(v?5:0),base+10+(v?0:5)],f=x=>'FL'+String(x).padStart(3,'0');
 return{fig:S(190,`<circle cx="200" cy="100" r="74" fill="#fff" stroke="${I}" stroke-width="2"/><path d="M200 26A74 74 0 0 1 200 174Z" fill="#dbe8f8"/>${T(200,20,'000')}${T(200,188,'180')}${T(284,104,'090',{a:'start'})}${T(116,104,'270',{a:'end'})}${A([200,100],[200+62*Math.sin(tr*Math.PI/180),100-62*Math.cos(tr*Math.PI/180)],R,4)}${T(20,30,v?'VFR':'IFR',{a:'start',s:20,b:1})}`,'Magnetic track on a compass'),q:`Magnetic track ${p3(tr)}°, ${v?'VFR':'IFR'} flight. Which cruising level follows the standard table?`,o:[f(l),...w.map(f)],ex:`Route ${p3(tr)}° : ${e?'moitié est, milliers impairs':'moitié ouest, milliers pairs'}${v?', plus 500 ft en VFR':''}. Donc ${f(l)}.`}});
// Panneaux d'aérodrome
const pn=(t,bg,fg,w=120)=>S(110,`<rect x="${200-w/2}" y="28" width="${w}" height="54" rx="4" fill="${bg}" stroke="${I}" stroke-width="3"/><text x="200" y="68" text-anchor="middle" font-size="36" font-weight="700" font-family="sans-serif" fill="${fg}">${t}</text>`,'Aerodrome sign');
const ne=()=>S(110,`<rect x="160" y="15" width="80" height="80" rx="4" fill="${R}" stroke="${I}" stroke-width="3"/><circle cx="200" cy="55" r="30" fill="none" stroke="#fff" stroke-width="7"/><rect x="180" y="50" width="40" height="10" fill="#fff"/>`,'Aerodrome sign');
const PN={rwy:[()=>pn('25-07',R,'#fff',150),'Runway-holding position, do not enter the runway without clearance','Rouge et blanc, 25-07 : point d\'arrêt avant piste'],cat:[()=>pn('25 CAT II',R,'#fff',210),'Category II runway-holding position','Rouge et blanc, CAT II : point d\'arrêt de catégorie II'],ne:[ne,'No entry to this area','Rouge, disque barré : entrée interdite'],loc:[()=>pn('A',I,Y,70),'You are on taxiway A','Noir, lettre jaune : tu es sur A'],dir:[()=>pn('B →',Y,I,120),'Taxiway B is to the right','Jaune, lettre noire et flèche : direction de B']};
G('gal6','09','img','Panneaux de circulation',()=>{const k=pick(Object.keys(PN)),z=PN[k];return{fig:z[0](),q:'What does this sign tell you?',o:[z[1],...shuf(Object.keys(PN).filter(x=>x!==k).map(x=>PN[x][1])).slice(0,3)],ex:`${z[2]}.`}});
// Feux d'axe de piste
const axe=(m)=>{let b=`<rect x="20" y="40" width="360" height="70" fill="#3b3b3b"/>`;for(let i=0;i<24;i++){const d=1200-i*50-25,c=d<=300?'#e2362a':d<=900?(i%2?'#e2362a':'#fff'):'#fff';b+=`<circle cx="${28+i*15}" cy="75" r="4.5" fill="${c}"/>`}b+=T(380,130,'Runway end',{a:'end'});for(const d of [900,300])b+=L([380-d*.3,34],[380-d*.3,116],Y,2)+(m?T(380-d*.3,28,d+' m'):badge(d===900?'A':'B',380-d*.3,22));return S(140,b,'Runway centre line lights near the runway end')};
G('gal7','09','img','Feux d\'axe en fin de piste',()=>{const k=pick(['A','B']);return{fig:axe(0),q:`At the yellow line ${k}, how much runway remains before the end?`,o:k==='A'?['900 m','300 m','600 m','1 500 m']:['300 m','900 m','600 m','150 m'],ex:'Blancs jusqu\'à 900 m de la fin, alternés rouge et blanc de 900 m à 300 m, puis rouges sur les 300 derniers mètres.'}});
// Catégories d'approche
G('gal8','06','calc','Vitesse au seuil et catégorie',()=>{const v=ri(95,125,1),f=1.3*v;return{q:`Stall speed in landing configuration at maximum certificated landing mass, VS0: ${v} kt. What is the threshold speed VAT used to find the approach category?`,num:f,tol:1.5,unit:'kt',ex:`VAT = 1,3 × VS0 = 1,3 × ${v} = ${Math.round(f)} kt.\nCatégorie : ${f<121?'B, de 91 à 120 kt':f<141?'C, de 121 à 140 kt':'D, de 141 à 165 kt'}.`}});
Object.assign(ATPL.sch,{
lum:c=>gal(Object.keys(LUM).map(k=>[lum(k,0),`${LUM[k][0]} : ${SENS[k][0]}. Au sol : ${SENS[k][1]}`])),
sigsol:()=>gal(Object.values(ZS).map(z=>[z[0](),z[2]])),
panneaux:()=>gal(Object.values(PN).map(z=>[z[0](),z[2]])),
feuxaxe:()=>axe(1)+'<p class="lg">Le motif change deux fois : à 900 m, puis à 300 m de la fin.</p>',
prio:()=>gal([[S(170,av(200,38,180,V)+av(200,130,0,B)+A([222,130],[262,90],R)+A([178,38],[138,78],R),'Face à face'),'Face à face : chacun à droite'],[S(170,av(200,130,0,B)+av(320,50,-90,V)+A([222,130],[272,110],R),'Convergence'),'Convergence : le bleu voit l\'autre à droite, il cède et passe derrière'],[S(170,av(200,50,0,V)+av(200,135,0,B)+A([222,130],[262,70],R),'Dépassement'),'Dépassement : le plus rapide passe à droite']]),
secteurs:()=>S(270,`<path d="M200 140L303 178A110 110 0 0 1 97 102Z" fill="#dbe8f8"/><path d="M200 140L200 30A110 110 0 0 1 303 178Z" fill="#d9ecd6"/><path d="M200 140L97 102A110 110 0 0 1 200 30Z" fill="#fbe3bf"/>${att(0,true,null).replace('translate(200 130)','translate(200 140)').replace('cy="130"','cy="140"')}${T(262,96,'Parallel',{b:1})}${T(262,112,'110°')}${T(156,80,'Offset',{b:1})}${T(156,96,'70°')}${T(146,190,'Direct',{b:1})}${T(146,206,'180°')}${T(200,262,'Secteur d\'où tu arrives. Rapprochement vers le nord, virages à droite')}`,'Secteurs d\'entrée dans une attente'),
hold1:()=>S(200,`<path d="M110 140H280A40 40 0 0 0 280 60H110A40 40 0 0 0 110 140Z" fill="none" stroke="${B}" stroke-width="4"/><circle cx="110" cy="140" r="7" fill="${R}"/>${A([230,140],[180,140],B,4)}${A([170,60],[220,60],B,4)}${T(110,168,'Repère')}${T(200,160,'Rapprochement : 1 min')}${T(200,50,'Éloignement')}${T(200,104,'1 min 30 au-dessus de 14 000 ft')}${T(200,190,'Virages : 25° d\'inclinaison ou 3° par seconde, la plus faible inclinaison')}`,'Circuit d\'attente'),
segments:()=>S(210,`<rect y="180" width="400" height="30" fill="#8a5526"/><path d="M10 50H90L150 80H220L330 160L390 100" fill="none" stroke="${B}" stroke-width="4"/>${T(48,38,'Arrival')}${T(118,54,'Initial')}${T(186,68,'Intermediate')}${T(290,106,'Final',{a:'start'})}${T(392,92,'Missed',{a:'end'})}${T(118,130,'300 m')}${T(186,130,'150 m')}${T(262,150,'75 m',{a:'end'})}${T(200,200,'Marge d\'obstacles dans l\'aire primaire',{f:'#fff'})}${badge('IAF',90,24).replace(/<text/,'<text')}`,'Segments d\'une approche'),
espaces:()=>`<table class="tb"><tr><th>Classe</th><th>IFR séparé de</th><th>VFR séparé de</th><th>VFR : clairance</th></tr>${[['A','tous','VFR interdit','sans objet'],['B','tous','tous','oui'],['C','IFR et VFR','IFR','oui'],['D','IFR','rien, info de trafic','oui'],['E','IFR','rien, info si possible','non'],['F','IFR si possible','rien','non'],['G','rien','rien','non']].map(r=>'<tr>'+r.map(x=>`<td>${x}</td>`).join('')+'</tr>').join('')}</table>`,
vmc:()=>S(200,`<rect y="172" width="400" height="28" fill="#8aa06a"/>${L([0,60],[400,60],I,2,'stroke-dasharray="6 5"')}${L([0,130],[400,130],I,2,'stroke-dasharray="6 5"')}${T(8,54,'FL100, 10 000 ft',{a:'start'})}${T(8,124,'3 000 ft ou 1 000 ft sol',{a:'start'})}${T(280,34,'8 km, 1 500 m, 1 000 ft',{b:1})}${T(280,98,'5 km, 1 500 m, 1 000 ft',{b:1})}${T(270,154,'F et G : 5 km, hors nuages, vue du sol',{b:1,s:11})}`,'Minimums VMC par tranche d\'altitude'),
sar:()=>gal([['V','V : besoin d\'assistance'],['X','X : besoin d\'assistance médicale'],['N','N : non'],['Y','Y : oui'],['↑','Flèche : nous allons dans cette direction']].map(([a,b])=>[S(120,`<text x="100" y="92" text-anchor="middle" font-size="88" font-weight="700" font-family="sans-serif" fill="${R}">${a}</text>`,b,200),b])),
intercept:()=>S(190,`${av(150,130,0,B)}${av(95,60,0,R,.8)}${T(150,176,'Toi')}${T(92,28,'Intercepteur, devant à gauche',{f:R})}${A([95,40],[40,46],R)}${T(290,70,'Il bat des ailes :')}${T(290,88,'« suis-moi »',{b:1})}${T(290,120,'Tu bats des ailes,')}${T(290,138,'et tu suis',{b:1})}`,'Interception'),
chiffre:()=>S(170,[['A',15,60],['B',24,96],['C',36,144],['D',52,208],['E',65,260],['F',80,320]].map(([k,e,w],i)=>`<rect x="50" y="${12+i*25}" width="${w}" height="18" fill="${['#cfe0f5','#aecbee','#8ab3e4','#6399d9','#3f7fcd','#1c5fc4'][i]}"/>`+T(30,26+i*25,k,{b:1})+T(56,26+i*25,`moins de ${e} m`,{a:'start',f:i>3?'#fff':I})).join(''),'Lettre de code selon l\'envergure')});
}
ATPL.bloc('010',String.raw`
# gal1
? Sans radio, la tour n'a que la lumière pour te parler. Le code est construit sur deux idées : vert autorise, rouge interdit. Une lumière fixe est un ordre définitif pour maintenant. Une série d'éclats est une étape intermédiaire ou un déplacement.
- Fixe vert en vol : autorisé à atterrir. Éclats verts en vol : reviens te présenter, la clairance viendra ensuite.
- Éclats blancs : toujours l'idée de rejoindre l'aire de trafic. En vol, pose-toi ici et va au parking. Au sol, retourne au point de départ.
- Accusé de réception : de jour, bats des ailes en vol, bouge ailerons ou gouverne au sol. De nuit, deux appels de phares.
! Vert fixe : fais-le. Vert à éclats : prépare-toi ou roule. Rouge fixe : stop ou cède. Rouge à éclats : va-t'en de là.
@ lum
# gal2
? La zone à signaux parle aux avions sans radio qui passent à la verticale. Les couleurs reprennent le code habituel : rouge et jaune pour danger et interdiction, blanc pour une consigne d'utilisation.
- Deux diagonales forment une croix : interdit. Une seule diagonale : prudence, aire en mauvais état ou autre raison.
- L'haltère dit où rouler. Les barres noires autorisent à rouler hors des pistes et voies, mais jamais à s'y poser.
! Croix jaune sur rouge : pas d'atterrissage. Une barre : précautions.
@ sigsol
# gal3
? Celui qui a la priorité garde cap et vitesse, pour rester prévisible. L'autre s'écarte, et passe derrière. La hiérarchie entre catégories vient de la capacité à manoeuvrer : le ballon ne se dirige pas, le planeur ne peut pas remonter, l'avion à moteur peut tout faire.
- Exceptions à la règle de droite : l'avion à moteur cède aux dirigeables, planeurs et ballons, et aux aéronefs qui en remorquent d'autres.
! Même catégorie : je cède à celui qui est à ma droite. Sinon, je cède au moins manoeuvrant.
@ prio
# gal4
? Les secteurs se construisent au repère. On trace une ligne inclinée de 70° par rapport à la branche de rapprochement. Elle sépare 180° d'entrée directe d'un demi-cercle, lui-même coupé en 110° d'entrée parallèle et 70° d'entrée décalée.
= Méthode rapide avec le cap d'arrivée. Prends le cap d'éloignement. Attente à droite : si ton cap est entre 0° et 70° à gauche de ce cap, entrée décalée. Entre 0° et 110° à droite, entrée parallèle. Tout le reste, directe. Attente à gauche : inverse les côtés.
- Entrée décalée : cap d'éloignement moins 30° pour une attente à droite, plus 30° à gauche. Cela t'ouvre vers le côté protégé.
- Tolérance de 5° de part et d'autre des limites : les deux entrées voisines sont admises.
! 70 décalée, 110 parallèle, 180 directe.
@ secteurs
# gal5
? La table fait voler à des niveaux différents les avions qui se croisent face à face. L'écart de 500 ft réservé au VFR les sépare aussi des IFR.
= Route magnétique de 000 à 179 : milliers impairs. De 180 à 359 : milliers pairs. En VFR, on ajoute 500 ft, soit FL055, FL075 vers l'est et FL065, FL085 vers l'ouest.
- Route magnétique, track : pas le cap. Avec du vent, les deux peuvent tomber de part et d'autre de 180°.
- Certains pays changent l'orientation de la table, comme la France, l'Italie ou l'Espagne avec un partage nord sud publié à l'AIP. L'examen utilise la table standard.
! Est impair, ouest pair, VFR plus 500.
# gal6
? La couleur du fond donne la nature du panneau. Rouge : obligation, on s'arrête. Jaune et noir : information, on lit et on continue.
- Localisation : fond noir, texte jaune. « Je suis là. » Direction : fond jaune, texte noir, avec une flèche.
- Un panneau 25-07 porte les deux seuils accessibles. À l'extrémité, il n'en porte qu'un.
! Fond noir, où je suis. Fond jaune, où je peux aller. Fond rouge, je m'arrête.
@ panneaux
# gal7
? Par faible visibilité, tu ne vois pas la fin de piste. Le code couleur te donne la distance restante sans rien lire : c'est ce qui permet de juger un arrêt décollage ou un atterrissage long.
- Vu depuis l'autre sens, les mêmes feux sont blancs : ils sont directionnels.
! 900 m : ça alterne. 300 m : tout rouge.
@ feuxaxe
# gal8
? Le rayon de virage, et donc la surface à protéger, dépend de la vitesse. Les procédures classent les avions par vitesse au seuil, pas par taille.
= VAT vaut 1,3 fois VS0, ou 1,23 fois VS1g, à la masse maximale certifiée à l'atterrissage. La plus grande des deux si les deux existent.
- Limites : A moins de 91 kt, B de 91 à 120, C de 121 à 140, D de 141 à 165, E de 166 à 210.
! 1,3 VS0 à la masse maximale d'atterrissage : la catégorie ne change pas avec la masse du jour.
# al01 | 01 | The Chicago Convention of 1944 established that every State has:
+ complete and exclusive sovereignty over the airspace above its territory
~ sovereignty only up to FL660 | La Convention ne fixe pas de plafond en niveau de vol.
~ shared sovereignty with neighbouring ICAO States | Elle est au contraire exclusive.
~ sovereignty over airspace up to 200 NM from its coast | Le territoire comprend la terre et les eaux territoriales, soit au plus 12 NM.
e Article 1. Tout le reste en découle : autorisations, règles, droits de trafic.
? Puisque chaque État est maître chez lui, un vol commercial régulier a besoin de son accord. C'est la raison d'être des libertés de l'air et des accords bilatéraux.
- Territoire : terres et eaux territoriales adjacentes. Au-dessus de la haute mer, les règles de l'air de l'Annexe 2 s'appliquent sans exception possible.
! Souveraineté complète et exclusive au-dessus du territoire.
v b | Over the high seas, which rules of the air apply?
+ those of ICAO Annex 2, without exception
~ those of the State of the operator | Cet État règle l'exploitation, pas les règles de l'air en haute mer.
~ those of the nearest coastal State | Un État côtier peut rendre le service ATS, mais il applique l'Annexe 2.
~ none, the airspace is free | L'Annexe 2 s'y applique intégralement.
e En haute mer, aucun État n'est souverain : l'Annexe 2 s'applique telle quelle.
# al02 | 01 | The right to land in a foreign State for refuelling, without picking up or setting down passengers, is the:
+ second freedom
~ first freedom | La première est le survol sans atterrir.
~ third freedom | La troisième permet de déposer des passagers venus de ton pays.
~ fifth freedom | La cinquième permet de transporter entre deux États étrangers.
e Escale technique, sans but commercial.
? Les libertés s'empilent, du moins au plus commercial. Les deux premières sont techniques et découlent de l'accord de transit de 1944. Les suivantes sont des droits de trafic, négociés entre États.
- Troisième : de chez moi vers chez toi. Quatrième : de chez toi vers chez moi. Cinquième : entre toi et un tiers, sur un vol qui part de chez moi ou y va.
- Septième : entre deux pays étrangers sans passer par chez moi. Huitième et neuvième : cabotage.
! 1 survoler, 2 escale technique, 3 amener, 4 ramener, 5 entre deux autres pays.
v b | An airline from State A flies A to B, then carries passengers from B to C on the same service. Which freedom covers the B to C leg?
+ fifth freedom
~ third freedom | Elle couvre seulement A vers B.
~ fourth freedom | Elle couvre B vers A.
~ second freedom | Elle ne donne aucun droit commercial.
e Transport entre deux États étrangers sur un service lié au pays de l'exploitant : cinquième.
v c | Carrying passengers between two airports of the same foreign State is called:
+ cabotage
~ transit | Le transit est le passage sans arrêt commercial.
~ code sharing | C'est un accord de vente entre compagnies.
~ wet leasing | C'est la location d'un avion avec équipage.
e Cabotage : huitième liberté si le vol prolonge un service venu de chez soi, neuvième s'il est autonome.
# al03 | 01 | Which ICAO annex deals with the operation of aircraft?
+ Annex 6
~ Annex 8 | L'Annexe 8 traite de la navigabilité.
~ Annex 2 | L'Annexe 2 traite des règles de l'air.
~ Annex 11 | L'Annexe 11 traite des services de la circulation aérienne.
e Annexe 6 : exploitation technique des aéronefs.
? Les annexes contiennent les normes et pratiques recommandées de l'OACI. L'ordre suit à peu près un vol : le pilote, l'air, la météo, les cartes, puis l'avion, puis le sol.
- 1 licences, 2 règles de l'air, 3 météo, 4 cartes, 5 unités, 6 exploitation, 7 immatriculation, 8 navigabilité, 9 facilitation, 10 télécommunications.
- 11 services ATS, 12 recherches et sauvetage, 13 accidents, 14 aérodromes, 15 information aéronautique, 16 environnement, 17 sûreté, 18 marchandises dangereuses, 19 gestion de la sécurité.
! 6 exploitation, 8 navigabilité, 13 accidents, 14 aérodromes, 17 sûreté.
v b | Which ICAO annex covers security, that is the protection against unlawful interference?
+ Annex 17
~ Annex 19 | L'Annexe 19 concerne la gestion de la sécurité, safety.
~ Annex 13 | L'Annexe 13 concerne les enquêtes accidents.
~ Annex 9 | L'Annexe 9 concerne la facilitation.
e Security, la sûreté, contre un acte volontaire : Annexe 17. Safety, la sécurité : Annexe 19.
v c | ICAO Annex 13 deals with:
+ aircraft accident and incident investigation
~ search and rescue | C'est l'Annexe 12.
~ aerodromes | C'est l'Annexe 14.
~ aeronautical information services | C'est l'Annexe 15.
e 12 on cherche, 13 on enquête, 14 on se pose.
# al04 | 01 | A State that cannot comply with an ICAO standard must:
+ notify ICAO of the difference
~ leave ICAO within 12 months | Une différence notifiée est tout à fait permise.
~ apply it anyway to international flights | La Convention lui permet de s'écarter, s'il le signale.
~ ask the other States to vote an exemption | Aucun vote n'est prévu : une simple notification suffit.
e Article 38. Les différences importantes sont aussi publiées dans l'AIP.
? Une norme est nécessaire à la sécurité, une pratique recommandée est souhaitable. L'OACI ne peut contraindre personne : le système repose sur la transparence, pour que les équipages étrangers sachent ce qui change.
- Standard : « shall ». Recommended practice : « should ».
! Norme non appliquée : différence notifiée à l'OACI, et publiée à l'AIP, partie GEN.
v b | In ICAO documents, a specification using the word "shall" is:
+ a standard, to which States conform or notify a difference
~ a recommended practice, only desirable | La pratique recommandée emploie « should ».
~ guidance material with no legal status | Les documents d'orientation n'imposent rien et n'emploient pas « shall » ainsi.
~ a law directly applicable to pilots in every State | Une norme doit être reprise dans le droit de chaque État.
e « Shall » pour une norme, « should » pour une pratique recommandée.
# al05 | 01 | Which convention gives the aircraft commander the power to restrain a person who jeopardises safety on board?
+ the Tokyo Convention, 1963
~ the Hague Convention, 1970 | Elle vise la capture illicite d'aéronefs, le détournement.
~ the Montreal Convention, 1971 | Elle vise le sabotage et les actes contre la sécurité de l'aviation civile.
~ the Warsaw Convention, 1929 | Elle traite de la responsabilité du transporteur.
e Tokyo 1963 : infractions et actes commis à bord, pouvoirs du commandant.
? Avant 1963, on ne savait pas quel droit s'appliquait dans un avion en vol. Tokyo donne compétence à l'État d'immatriculation et pouvoir au commandant : contraindre, débarquer, remettre aux autorités.
- Ces pouvoirs courent de la fermeture des portes extérieures après embarquement à l'ouverture d'une porte pour débarquer.
! Tokyo : à bord. La Haye : détournement. Montréal 1971 : sabotage. Varsovie et Montréal 1999 : argent et responsabilité.
v b | The Hague Convention of 1970 deals mainly with:
+ unlawful seizure of aircraft
~ carrier liability for baggage | C'est Varsovie, puis Montréal 1999.
~ damage to third parties on the surface | C'est la convention de Rome.
~ acts committed on board that disturb good order | C'est Tokyo.
e La Haye 1970 : hijacking, avec obligation de poursuivre ou d'extrader.
v c | Liability of the air carrier for passengers and baggage is governed today mainly by the:
+ Montreal Convention, 1999
~ Tokyo Convention, 1963 | Elle traite des infractions à bord.
~ Chicago Convention, 1944 | Elle organise l'aviation internationale entre États.
~ Montreal Convention, 1971 | Même ville, autre sujet : le sabotage.
e Montréal 1999 modernise et remplace le système de Varsovie.
# al06 | 02 | The nationality of an aircraft is determined by:
+ the State in which it is registered
~ the State where the operator has its main office | L'exploitant peut être d'un autre pays que l'immatriculation.
~ the State of its manufacturer | C'est l'État de conception ou de construction, sans effet sur la nationalité.
~ the nationality of its commander | Le commandant n'entre pas en compte.
e Article 17 de la Convention. Une seule immatriculation à la fois.
? L'immatriculation rattache l'avion à un État responsable : certificat de navigabilité, droit applicable à bord, licence radio.
- Un avion ne peut pas être valablement immatriculé dans deux États. L'immatriculation peut en revanche passer de l'un à l'autre.
! Nationalité de l'avion : son immatriculation.
v b | Can an aircraft be validly registered in two States at the same time?
+ no, but its registration may be changed from one State to another
~ yes, if both are ICAO members | L'article 18 l'interdit.
~ yes, for leased aircraft | Une location peut transférer des responsabilités, pas doubler l'immatriculation.
~ no, and it can never be changed | Le transfert est explicitement prévu.
e Article 18 : pas de double immatriculation, transfert possible.
# al07 | 02 | Under Part-FCL, the minimum age for the issue of a CPL and an ATPL is respectively:
+ 18 and 21 years
~ 17 and 21 years | 17 ans est l'âge du PPL.
~ 18 and 23 years | 21 ans suffisent pour l'ATPL.
~ 21 and 23 years | 21 ans est l'âge de l'ATPL, pas du CPL.
e PPL 17, CPL 18, ATPL 21.
? Ton examen théorique ATPL sert aussi à demander un CPL et un IR, puis l'ATPL une fois l'expérience acquise.
- Validité du théorique ATPL : 36 mois pour obtenir CPL et IR, puis 7 ans après la dernière validité d'IR portée sur la licence pour l'ATPL.
- ATPL : 1 500 h, dont 500 h en multipilote sur avion.
! Vérifie ta date de fin des 36 mois : le CPL et l'IR doivent être délivrés avant.
v b | After passing the last ATPL theory paper, within which period must a CPL and an IR be issued for the theory to remain valid?
+ 36 months
~ 18 months | 18 mois est le délai pour passer toutes les épreuves théoriques.
~ 24 months | 24 mois est le délai pour le LAPL et le PPL.
~ 7 years | 7 ans concerne la délivrance de l'ATPL, comptés depuis la fin de validité de l'IR.
e 18 mois pour passer les examens, 36 mois pour utiliser le résultat.
# al08 | 02 | A pilot aged 61 may act as pilot of a commercial air transport aeroplane only:
+ as a member of a multi-pilot crew
~ as commander | L'âge ne donne pas ce privilège ni cette obligation.
~ on domestic flights | Aucune limite géographique dans la règle européenne.
~ if the other pilot is over 60 as well | Cette ancienne contrainte n'est pas la règle citée.
e De 60 à 64 ans : équipage multipilote obligatoire en transport commercial. À 65 ans, plus de transport commercial.
? Le risque visé est l'incapacité soudaine : un second pilote doit pouvoir finir le vol.
- Certificat médical de classe 1 : valable 12 mois, ramenés à 6 mois à partir de 60 ans, ou à 40 ans en transport commercial de passagers monopilote.
! 60 ans : jamais seul en transport commercial. 65 ans : fin du transport commercial.
v b | A 32-year-old commercial pilot flies multi-crew airliners. The class 1 medical certificate is valid for:
+ 12 months
~ 6 months | 6 mois s'appliquent à 60 ans, ou à 40 ans en monopilote avec passagers.
~ 24 months | 24 mois est une durée possible en classe 2, à partir de 40 ans.
~ 60 months | 60 mois est la classe 2 avant 40 ans.
e Classe 1 : 12 mois dans le cas courant.
# al09 | 02 | To carry passengers as pilot in command, within the preceding 90 days you must have made at least:
+ 3 take-offs, approaches and landings in the same type or class
~ 5 take-offs and landings, one of them at night | Ni le nombre ni la condition ne sont justes.
~ 1 take-off and landing with an instructor | Ce n'est pas l'expérience récente demandée.
~ 12 hours of flight time | 12 heures entrent dans la prorogation de la qualification de classe SEP.
e De nuit sans IR valide, une de ces trois rotations doit avoir été faite de nuit.
? On perd d'abord la précision à l'atterrissage. La règle vise le geste, pas les heures.
- Le simulateur de vol représentant le même type ou la même classe est accepté.
! 3 en 90 jours. De nuit, 1 de nuit, sauf IR valide.
v b | A pilot without an instrument rating wants to carry passengers at night. In the last 90 days the pilot needs:
+ 3 take-offs, approaches and landings, at least one at night
~ 3 take-offs, approaches and landings, all at night | Une seule de nuit suffit.
~ 3 take-offs, approaches and landings by day only | Il en manque une de nuit, faute d'IR.
~ only one landing at night | Il en faut trois au total.
e Le titulaire d'un IR valide est dispensé de la condition de nuit.
# al10 | 05 | Two aircraft approach each other head-on, or nearly so. The rule is that:
+ each shall alter its heading to the right
~ the slower one shall alter its heading to the left | La vitesse ne compte pas, et la gauche les ferait converger.
~ the one with the other on its right gives way | C'est la règle des routes convergentes.
~ the lower one maintains heading and speed | La hauteur ne compte qu'entre deux avions à l'atterrissage.
e Face à face, personne n'a la priorité : les deux tournent à droite.
? En se décalant tous les deux à droite, ils se croisent côté gauche. Une seule règle symétrique évite qu'ils choisissent le même côté.
! Face à face : à droite, tous les deux.
@ prio
v b | You are overtaking a slower aeroplane in flight. You must:
+ alter heading to the right and stay clear until well past
~ pass above or below without changing heading | La règle interdit de passer au-dessus, en dessous ou devant, sauf très au large.
~ pass on the left, because the commander sits there | Le dépassement se fait par la droite.
~ call the other aircraft, which must give way | L'avion dépassé garde la priorité.
e Dépassement par la droite. L'avion rattrapé est prioritaire, même si toi tu montes ou descends.
v c | An aircraft is overtaking when it approaches another from behind, on a line forming with the plane of symmetry an angle of less than:
+ 70°
~ 110° | 110° est l'angle couvert par chaque feu latéral depuis l'avant.
~ 45° | La limite est plus large.
~ 140° | 140° est l'angle total du feu arrière.
e 180° moins 110° : à moins de 70° de l'arrière, on ne voit plus les feux latéraux, seulement le feu blanc.
# al11 | 05 | Two powered aeroplanes are on approach to land at the same aerodrome. Which has right of way?
+ the lower one, but it must not cut in front of another in final approach
~ the higher one, because it has more energy | C'est l'inverse.
~ the faster one | La vitesse ne donne pas de priorité.
~ the one on the right | La règle de droite cède devant celle de l'atterrissage.
e Le plus bas passe, sans abuser de la règle pour doubler.
? Le plus bas a le moins de solutions et le moins de temps. La deuxième moitié de la phrase évite qu'on descende exprès pour gagner la place.
- Un avion en atterrissage ou en finale a la priorité sur ceux en vol et ceux qui manoeuvrent au sol. Un avion contraint d'atterrir a la priorité sur tous.
! Le plus bas passe, mais ne coupe pas la route.
v b | An aircraft taxiing on the manoeuvring area must give way to:
+ aircraft taking off or about to take off
~ other taxiing aircraft on its left | Il cède à ceux qui viennent de sa droite.
~ vehicles towing aircraft | Ce sont eux qui cèdent aux avions au roulage.
~ nobody, if it holds a taxi clearance | La clairance ne supprime pas les priorités.
e Décollage et atterrissage priment sur le roulage.
# al12 | 05 | A lighted red stop bar crosses the taxiway, but the tower has just cleared you onto the runway. You should:
+ hold, and ask the tower to confirm or switch off the stop bar
~ cross it, since the clearance has priority | Il faut les deux : la clairance et la barre éteinte.
~ cross it slowly with the strobes on | On ne franchit jamais une barre allumée.
~ leave the taxiway and wait on the apron | S'arrêter avant la barre suffit.
e Les deux conditions sont cumulatives : clairance reçue et barre éteinte.
? Barre et clairance sont deux barrières indépendantes contre l'incursion de piste. Si elles se contredisent, l'une des deux est une erreur : on s'arrête et on demande.
- La barre éteinte sans clairance ne suffit pas non plus.
! Rouge allumé : je ne franchis pas, quoi qu'on me dise.
v b | The stop bar in front of you is switched off, but you received no clearance to enter the runway. You:
+ hold at the runway-holding position
~ may enter, since the lights are off | Éteinte, la barre n'est pas une autorisation.
~ may line up but not take off | S'aligner demande une clairance explicite.
~ may cross if no aircraft is on final | À un aérodrome contrôlé, la tour décide.
e Il faut la clairance et la barre éteinte.
# al13 | 05 | The navigation lights of an aeroplane consist of:
+ red on the left wing, green on the right wing, white facing aft
~ green on the left wing, red on the right wing, white facing aft | Les couleurs sont inversées.
~ red on both wings and white on the nose | Les feux latéraux ont deux couleurs pour donner le sens de vol.
~ white on both wings and red on the tail | Le rouge arrière n'existe pas dans ce code.
e Même code qu'en mer : bâbord rouge, tribord vert.
? Les couleurs donnent le sens de déplacement la nuit. Rouge vu à droite et vert à gauche : il vient vers toi. L'inverse n'existe que si tu le suis, mais alors tu vois surtout le feu blanc.
- Feux latéraux : 110° chacun depuis l'avant. Feu arrière : 140°.
! Rouge à gauche, vert à droite, blanc derrière.
v b | At night, at your level, you see a red light on your right moving steadily left. The other aircraft:
+ crosses from right to left, and you must give way
~ crosses from right to left, and it must give way to you | Tu l'as à ta droite : c'est toi qui cèdes.
~ flies away from you | De derrière, tu verrais le feu blanc.
~ comes head-on | De face, tu verrais le rouge et le vert ensemble.
e Tu vois son aile gauche : il se dirige vers ta gauche. Il est à ta droite, tu cèdes.
# al14 | 05 | Below FL100 and above 3 000 ft AMSL in class E, the VMC minima are:
+ 5 km visibility, 1 500 m horizontally and 1 000 ft vertically from cloud
~ 8 km visibility, 1 500 m horizontally and 1 000 ft vertically from cloud | 8 km s'appliquent à partir du FL100.
~ 5 km visibility, clear of cloud and in sight of the surface | Ces minima valent en classes F et G, à basse altitude.
~ 1 500 m visibility, clear of cloud | Réduction possible seulement en F et G, à basse altitude et basse vitesse.
e 5 km, puis 8 km à partir de 10 000 ft.
? Le principe reste « voir et éviter ». Sous le FL100, la vitesse est limitée à 250 kt, donc 5 km laissent le temps de réagir. Au-dessus, on vole plus vite, d'où 8 km.
- 1 500 m et 1 000 ft : la distance laisse le temps de voir un avion qui sort du nuage.
! 5 km sous le FL100, 8 km au-dessus. Toujours 1 500 m et 1 000 ft, sauf tout en bas en F et G.
@ vmc
v b | At FL120 in class D, the flight visibility required for VFR is:
+ 8 km
~ 5 km | 5 km s'arrêtent au FL100.
~ 10 km | 10 km est la valeur de CAVOK, pas un minimum VMC.
~ 1 500 m | 1 500 m est la distance horizontale aux nuages.
e À partir de 10 000 ft AMSL, ou FL100 si l'altitude de transition est plus basse : 8 km.
v c | At 1 000 ft above ground in class G, a VFR flight must at least remain:
+ clear of cloud and in sight of the surface
~ 1 500 m horizontally and 1 000 ft vertically from cloud | C'est la règle plus haut et en espace contrôlé.
~ 500 ft below cloud with no surface contact | La vue de la surface est justement exigée.
~ 8 km from any cloud | 8 km est une visibilité, pas une distance aux nuages.
e À 3 000 ft ou moins, ou 1 000 ft sol, en classes F et G : hors nuages, vue de la surface.
# al15 | 05 | Special VFR in a control zone may be authorised for an aeroplane when the ground visibility and ceiling are at least:
+ 1 500 m and 600 ft
~ 5 km and 1 500 ft | Ce sont les seuils du VFR normal en zone de contrôle.
~ 800 m and 600 ft | 800 m est la valeur des hélicoptères.
~ 3 km and 1 000 ft | Ces valeurs ne sont pas celles de la règle européenne.
e Plafond 180 m, soit 600 ft. De jour, sauf exception de l'autorité.
? Une zone de contrôle protège les IFR à basse altitude. Sous 5 km ou 1 500 ft, le VFR ordinaire y est interdit. Le VFR spécial permet au contrôleur d'accepter quand même un vol, en le séparant des IFR.
- Pilote : hors nuages, vue de la surface, visibilité en vol d'au moins 1 500 m, vitesse de 140 kt au plus.
! VFR normal en CTR : 5 km et 1 500 ft. Spécial : 1 500 m et 600 ft.
v b | Below which reported conditions does a control zone require a special VFR clearance?
+ visibility below 5 km or ceiling below 1 500 ft
~ visibility below 8 km or ceiling below 3 000 ft | Trop élevé.
~ visibility below 1 500 m or ceiling below 600 ft | En dessous, même le VFR spécial est refusé.
~ visibility below 5 km or ceiling below 600 ft | 600 ft est le plancher du VFR spécial.
e Une seule des deux conditions suffit.
# al16 | 05 | Except for take-off and landing, over a congested area a VFR flight must stay at least:
+ 1 000 ft above the highest obstacle within 600 m of the aircraft
~ 500 ft above the ground | C'est la règle hors agglomération.
~ 1 000 ft above the highest obstacle within 8 km | 8 km est le rayon du VFR de nuit et de l'IFR.
~ 2 000 ft above the ground | 2 000 ft s'appliquent en montagne, de nuit ou en IFR.
e Soit 300 m au-dessus de l'obstacle, dans un rayon de 600 m.
? Il faut pouvoir se poser sans danger pour les gens au sol en cas de panne moteur. La hauteur donne le temps et la distance de planer.
- Ailleurs : 500 ft au-dessus du sol, ou de l'obstacle le plus haut dans un rayon de 150 m.
! Ville : 1 000 ft, 600 m. Campagne : 500 ft, 150 m.
v b | An IFR flight over mountainous terrain, with no published minimum altitude, must clear the highest obstacle within 8 km by at least:
+ 2 000 ft
~ 1 000 ft | 1 000 ft suffisent hors montagne.
~ 1 500 ft | Cette valeur n'est pas celle de la règle.
~ 500 ft | C'est la hauteur VFR de jour hors agglomération.
e 600 m, soit 2 000 ft, en montagne. 300 m, soit 1 000 ft, ailleurs. Rayon de 8 km autour de la position estimée.
# al17 | 05 | You are intercepted. The interceptor, ahead and to your left, rocks its wings and makes a slow turn. You must:
+ rock your wings and follow
~ climb and leave the area | Fuir peut être pris pour un acte hostile.
~ continue on your route and squawk 7500 | 7500 annonce un détournement. L'interception demande 7700, sauf instruction contraire.
~ lower the landing gear immediately | Le train sorti répond à l'ordre d'atterrir.
e Battement d'ailes : « suis-moi ». Tu réponds de la même façon et tu suis.
? L'intercepteur vient à gauche car c'est là que le commandant le voit. Sa réponse visuelle attendue confirme que tu as compris, même sans radio commune.
- Aussi : appeler sur 121,5 MHz, prévenir l'ATS, afficher 7700 sauf instruction contraire.
- Dégagement brutal en montée de 90° ou plus : « tu peux continuer ».
- Train sorti, phares fixes, survol de la piste : « pose-toi ici ».
! Battre des ailes veut dire « compris, je fais ».
@ intercept
v b | The interceptor makes an abrupt climbing turn of 90° or more away from you, without crossing your track. It means:
+ you may proceed
~ follow me | Ce serait un battement d'ailes et un virage lent.
~ land at this aerodrome | Il survolerait la piste train sorti.
~ you are entering a prohibited area | Ce signal n'existe pas sous cette forme.
e Il te libère. Réponds par un battement d'ailes.
v c | When intercepted, unless ATS instructs otherwise, you set the transponder to:
+ 7700
~ 7600 | 7600 est la panne radio.
~ 7500 | 7500 est l'intervention illicite.
~ 2000 | 2000 est l'entrée dans un espace sans code assigné.
e 7700 et un appel sur 121,5 MHz.
# al18 | 07 | In class D airspace, an IFR flight is:
+ separated from other IFR flights and given traffic information about VFR flights
~ separated from both IFR and VFR flights | C'est le cas en classe C, ou B.
~ not separated from any flight | C'est la classe G.
~ prohibited | L'IFR est admis dans toutes les classes.
e En D, le contrôleur sépare IFR et IFR. Il informe pour le reste.
? Les classes vont de A à G par service décroissant. En D, tout le monde a une clairance et une radio, donc le contrôleur connaît tout le trafic, mais le pilote doit voir et éviter les VFR.
- Limite de 250 kt sous le FL100 : tous les vols en D, E, F et G, et les VFR en C.
! C sépare IFR et VFR. D sépare seulement les IFR. E n'exige rien des VFR.
@ espaces
v b | In which class of airspace is VFR not permitted?
+ class A
~ class B | Le VFR y est admis, séparé de tout le monde.
~ class C | Le VFR y est admis, séparé des IFR.
~ class E | Le VFR y vole même sans clairance.
e A pour IFR seulement.
v c | In which controlled airspace may a VFR flight enter without clearance and without radio?
+ class E
~ class D | Clairance et contact radio obligatoires.
~ class C | Clairance et contact radio obligatoires.
~ class G | Pas de clairance non plus, mais ce n'est pas un espace contrôlé.
e Classe E : contrôlée pour les IFR, libre pour les VFR. D'où la vigilance extérieure, même en IFR.
# al19 | 07 | The minimum vertical separation between two RVSM-approved IFR flights at FL330 and above, in RVSM airspace, is:
+ 1 000 ft
~ 2 000 ft | 2 000 ft s'appliquent si l'un des deux n'est pas homologué RVSM.
~ 500 ft | 500 ft séparent un VFR d'un IFR dans la table des niveaux.
~ 1 500 ft | Cette valeur n'existe pas dans les minimums verticaux.
e RVSM : 1 000 ft du FL290 au FL410 inclus.
? En haute altitude, la pression varie peu avec la hauteur : une petite erreur de capteur donne une grande erreur d'altitude. D'où 2 000 ft autrefois. Des altimètres plus précis ont permis de revenir à 1 000 ft.
- Équipement : deux chaînes altimétriques indépendantes, alerte d'altitude, tenue d'altitude automatique, transpondeur avec report d'altitude.
! FL290 à FL410 : 1 000 ft si tout le monde est homologué. Au-dessus du FL410 : 2 000 ft.
v b | Above FL410, the vertical separation between IFR flights is:
+ 2 000 ft
~ 1 000 ft | L'espace RVSM s'arrête au FL410 inclus.
~ 3 000 ft | Aucune règle ne demande autant.
~ 4 000 ft | C'est l'écart entre deux niveaux du même sens de vol, pas la séparation.
e Niveaux de croisière FL450, FL490 vers l'est, FL430, FL470 vers l'ouest : 2 000 ft entre deux sens.
v c | You lose one of the two primary altimeter systems in RVSM airspace. You should:
+ inform ATC that you are "unable RVSM due equipment"
~ continue without telling anyone, one system is enough | L'homologation demande deux systèmes indépendants.
~ descend immediately without clearance | Pas de changement de niveau sans clairance, sauf urgence.
~ switch the transponder off | Il est indispensable à la surveillance.
e L'ATC rétablit 2 000 ft ou te sort de l'espace RVSM.
# al20 | 07 | The three ATS alerting phases, in order of increasing concern, are:
+ INCERFA, ALERFA, DETRESFA
~ ALERFA, INCERFA, DETRESFA | L'incertitude vient avant l'alerte.
~ INCERFA, DETRESFA, ALERFA | La détresse est le dernier stade.
~ PAN, MAYDAY, SOS | Ce sont des messages de l'équipage, pas des phases ATS.
e Incertitude, alerte, détresse.
? L'escalade suit le temps et l'information. On commence par chercher sans mobiliser, puis on alerte, puis on lance les secours.
- INCERFA : pas de nouvelles 30 minutes après l'heure prévue d'un compte rendu ou de l'arrivée.
- ALERFA : les recherches n'ont rien donné, ou un avion autorisé à atterrir ne s'est pas posé 5 minutes après l'heure estimée.
- DETRESFA : carburant épuisé ou insuffisant, atterrissage forcé probable, danger grave.
! 30 minutes : incertitude. 5 minutes après l'atterrissage prévu : alerte.
v b | An aircraft was cleared to land and has not landed 5 minutes after the estimated landing time. No contact. Which phase applies?
+ alert phase
~ uncertainty phase | Elle s'applique à 30 minutes sans nouvelles en route.
~ distress phase | Il faudrait des indices de danger grave ou de carburant épuisé.
~ no phase before 30 minutes | Le cas d'un avion en finale est traité bien plus vite.
e ALERFA. Un avion attendu à la piste ne disparaît pas sans raison.
# al21 | 07 | IFR radio communication failure under SERA, in force since 1 May 2025: when continuing, you maintain the last assigned speed and level for:
+ 20 minutes, then follow the filed flight plan
~ 7 minutes, then follow the filed flight plan | C'était la règle européenne précédente. Beaucoup de banques d'examen la citent encore.
~ 3 minutes, then descend to the minimum altitude | 3 minutes n'est pas dans la règle.
~ 30 minutes, then land at the nearest aerodrome | 30 minutes concernent l'atterrissage après l'heure estimée.
e Les 20 minutes partent du compte rendu manqué, ou de l'affichage du code 7600.
? Le contrôleur ne peut plus te parler : il doit deviner ce que tu vas faire. Le délai lui laisse le temps d'écarter les autres avant que tu reprennes le profil du plan de vol.
- Ensuite : route du plan de vol jusqu'à l'aide désignée, attente si besoin, descente à la dernière heure d'approche prévue accusée, sinon à l'heure estimée, puis atterrissage dans les 30 minutes.
- Code 7601, nouveau : panne radio en IFR et poursuite en VMC pour se poser à l'aérodrome approprié le plus proche.
! 7600 et 20 minutes en IFR. 7601 si tu restes en VMC pour te poser. À vérifier dans l'AIP du pays : l'application varie.
v b | IFR flight, radio failure, and you decide to continue in VMC and land at the nearest suitable aerodrome. Under current SERA rules, you squawk:
+ 7601
~ 7600 | 7600 signifie maintenant que tu poursuis selon les règles IFR.
~ 7700 | La panne radio seule n'est pas une détresse.
~ 7000 | 7000 est le code VFR par défaut en Europe.
e 7601 existe depuis le 1er mai 2025 dans SERA. Il dit au contrôleur que tu vas te poser à vue.
v c | After an IFR radio failure, you should land, if possible, within how long after the ETA or last acknowledged expected approach time, whichever is later?
+ 30 minutes
~ 10 minutes | Trop court pour une approche complète avec attente.
~ 20 minutes | 20 minutes est le délai de maintien du dernier niveau.
~ 60 minutes | L'espace n'est pas gardé aussi longtemps.
e L'ATC protège l'approche pendant ces 30 minutes.
# al22 | 06 | In a standard ICAO holding pattern at 10 000 ft, turns are to the:
+ right, with a 1 minute outbound leg
~ left, with a 1 minute outbound leg | À gauche, l'attente est non standard et publiée comme telle.
~ right, with a 1.5 minute outbound leg | 1 minute 30 s'applique au-dessus de 14 000 ft.
~ left, with a 2 minute outbound leg | Ni le sens ni la durée ne sont standard.
e À droite, 1 minute jusqu'à 14 000 ft, 1 minute 30 au-dessus.
? Plus haut, la vitesse vraie augmente : les virages prennent plus de place, et il faut une branche plus longue pour se stabiliser sur l'axe.
- Vitesse maximale, conditions normales : 230 kt jusqu'à 14 000 ft, 240 kt jusqu'à 20 000 ft, 265 kt jusqu'à 34 000 ft, Mach 0,83 au-dessus.
- Vent : on corrige l'éloignement, en dérive et en temps, pour que le rapprochement soit sur l'axe.
! Droite, 1 minute, 14 000 ft, puis 1 minute 30.
@ hold1
v b | The maximum holding speed at 9 000 ft in normal conditions for a jet, under PANS-OPS, is:
+ 230 kt IAS
~ 210 kt IAS | Certaines attentes publiées sont plus restrictives, mais ce n'est pas la règle générale.
~ 265 kt IAS | C'est la limite de 20 000 à 34 000 ft.
~ 250 kt IAS | C'est la limite de vitesse sous FL100, pas celle de l'attente.
e 230 kt jusqu'à 14 000 ft.
v c | In an entry by offset procedure into a right-hand hold, after passing the fix you fly a track that differs from the outbound track by:
+ 30°, towards the holding side
~ 30°, towards the non-holding side | Le côté non protégé n'est pas fait pour ça.
~ 45°, towards the holding side | 45° est l'angle du virage conventionnel, pas de cette entrée.
~ 70°, towards the holding side | 70° est la largeur du secteur, pas l'angle à voler.
e 30° côté attente pendant 1 minute, puis virage pour intercepter le rapprochement.
# al23 | 06 | In the final segment of a non-precision approach with a final approach fix, the minimum obstacle clearance is:
+ 75 m
~ 300 m | 300 m est la marge du segment initial.
~ 150 m | 150 m est la marge du segment intermédiaire.
~ 30 m | 30 m est la marge en montée initiale de remise de gaz.
e 246 ft. Sans FAF, la marge passe à 90 m.
? Plus on s'approche, plus la position est précise et l'aire étroite. On peut donc réduire la marge sans augmenter le risque : 300, 150, puis 75 m.
- MOC : marge entre l'obstacle le plus haut de l'aire primaire et l'altitude minimale. Dans l'aire secondaire, elle décroît jusqu'à zéro au bord.
! 300, 150, 75. Remise de gaz : pente de 2,5 % sauf mention contraire.
@ segments
v b | Unless otherwise published, the missed approach climb gradient used for obstacle clearance is:
+ 2.5%
~ 3.3% | 3,3 % est la pente standard au départ.
~ 5% | Une valeur aussi forte serait publiée sur la carte.
~ 0.8% | 0,8 % est la marge ajoutée à la pente des obstacles au départ.
e Si tu ne tiens pas 2,5 % sur un moteur, il faut des minimums plus hauts ou un autre plan.
v c | The standard procedure design gradient for an instrument departure is:
+ 3.3%
~ 2.5% | 2,5 % est la surface d'identification des obstacles, ou la remise de gaz.
~ 0.8% | C'est la marge seule.
~ 5% | Trop fort comme valeur de base.
e 2,5 % de surface d'obstacles plus 0,8 % de marge donnent 3,3 %, soit environ 200 ft par NM.
# al24 | 06 | An aeroplane has a VAT of 137 kt. Its approach category is:
+ C
~ B | B s'arrête à 120 kt.
~ D | D commence à 141 kt.
~ A | A s'arrête à 90 kt.
e Catégorie C : de 121 à 140 kt.
? La vitesse fixe le rayon de virage en circuit à vue et en remise de gaz, donc la taille de l'aire protégée.
- Manoeuvre à vue, vitesses maximales : A 100 kt, B 135 kt, C 180 kt, D 205 kt, E 240 kt.
! 91, 121, 141, 166 : seuils bas de B, C, D et E.
v b | The maximum speed for visual manoeuvring (circling) in category C is:
+ 180 kt
~ 135 kt | 135 kt est la limite de la catégorie B.
~ 205 kt | 205 kt est la limite de la catégorie D.
~ 140 kt | 140 kt est la vitesse maximale au seuil en C, pas en circuit.
e Au-delà, tu sors de l'aire où les obstacles ont été vérifiés.
# al25 | 08 | The AIRAC system works on a cycle of:
+ 28 days
~ 14 days | Trop court pour distribuer et charger les données.
~ 30 days | Le cycle ne suit pas les mois.
~ 56 days | On réserve 56 jours de préavis pour les changements majeurs, mais le cycle reste de 28 jours.
e Mêmes dates partout dans le monde, toujours un jeudi.
? Une route modifiée doit apparaître le même jour sur les cartes, dans les FMS et chez les contrôleurs. Des dates communes rendent cela possible.
- Les informations doivent parvenir aux usagers au moins 28 jours avant leur entrée en vigueur, ce qui impose une diffusion au moins 42 jours avant.
! 28 jours : le cycle de ta base de données FMS.
v b | Which part of the AIP contains the description of aerodromes, their runways and charts?
+ AD
~ GEN | GEN : règles nationales, unités, redevances, différences avec l'OACI.
~ ENR | ENR : espaces, routes, aides et procédures en route.
~ SUP | Un supplément est une modification temporaire, pas une partie.
e Trois parties : GEN, ENR, AD.
# al26 | 08 | A temporary change to information in the AIP, lasting three months or more, is published as:
+ an AIP supplement
~ an AIP amendment | L'amendement change le texte de façon permanente.
~ an AIC | La circulaire donne des explications ou conseils qui ne relèvent ni de l'AIP ni du NOTAM.
~ a SNOWTAM | Un SNOWTAM décrit l'état des surfaces contaminées.
e Supplément : temporaire et long, ou temporaire avec beaucoup de texte et de dessins.
? Le support dépend de la durée et de l'urgence. Permanent : amendement. Temporaire et long : supplément. Court ou urgent : NOTAM.
- SNOWTAM : validité maximale de 8 heures, et nouveau message à chaque changement notable.
- ASHTAM : activité volcanique et cendres.
! Amendement : permanent. Supplément : temporaire long. NOTAM : court ou urgent.
v b | The maximum validity of a SNOWTAM is:
+ 8 hours
~ 24 hours | C'était l'ancienne limite, avant la méthode de compte rendu mondiale.
~ 6 hours | Ce n'est pas la valeur retenue.
~ 28 days | C'est le cycle AIRAC.
e Un nouveau SNOWTAM est émis dès que l'état de piste change.
# al27 | 09 | The aerodrome reference code letter C corresponds to a wingspan of:
+ 24 m up to but not including 36 m
~ 15 m up to but not including 24 m | C'est la lettre B.
~ 36 m up to but not including 52 m | C'est la lettre D.
~ 52 m up to but not including 65 m | C'est la lettre E.
e A320 et B737 : lettre C. Leurs ailettes sont dessinées pour rester sous 36 m.
? La lettre règle la largeur des voies de circulation, des postes et des distances de sécurité : tout ce qui dépend de l'envergure. Le chiffre règle la piste.
- Chiffre, longueur de piste de référence de l'avion : 1 moins de 800 m, 2 de 800 à 1 200, 3 de 1 200 à 1 800, 4 à partir de 1 800 m.
! Chiffre : longueur. Lettre : envergure. C s'arrête à 36 m.
@ chiffre
v b | The code NUMBER of the aerodrome reference code is based on:
+ the aeroplane reference field length
~ the wingspan | C'est la lettre.
~ the maximum take-off mass | La masse n'entre pas dans le code de référence.
~ the approach speed | Elle sert aux catégories d'approche, dans un autre document.
e Longueur de piste nécessaire à la masse maximale, au niveau de la mer, en atmosphère standard, sans vent ni pente.
# al28 | 09 | Lights at the end of the runway, seen by an aircraft rolling towards it, are:
+ red
~ green | Le vert est au seuil, vu en approche.
~ blue | Le bleu borde les voies de circulation.
~ white | Le blanc borde la piste.
e Seuil vert, fin rouge.
? Le même endroit est un seuil dans un sens et une fin dans l'autre. Les feux sont donc directionnels : verts côté approche, rouges côté piste.
- Bords de piste : blancs, avec du jaune sur les 600 derniers mètres ou le dernier tiers, la plus courte des deux distances.
- Voie de circulation : axe vert, bords bleus.
! Vert j'entre, rouge je sors, blanc la piste, bleu et vert le roulage.
@ feuxaxe
v b | Taxiway centre line lights and taxiway edge lights are respectively:
+ green and blue
~ blue and green | Couleurs inversées.
~ white and blue | Le blanc est réservé à la piste.
~ yellow and red | Le jaune apparaît seulement en alternance avec le vert, près de la piste.
e Vert au milieu, bleu sur les bords.
v c | Leaving the runway, you see taxiway centre line lights alternating green and yellow. This means that:
+ you are still inside the runway or ILS protected area
~ the taxiway is closed | Une voie fermée porte des croix.
~ you are on a rapid exit taxiway beyond the holding point | Après la zone protégée, l'axe est tout vert.
~ you must stop at once | L'alternance n'est pas un ordre d'arrêt : au contraire, il faut dégager.
e Annonce « runway vacated » quand l'avion entier a passé le point d'arrêt, là où l'axe redevient vert.
# al29 | 11 | A visual signal made by survivors on the ground with the shape of an X means:
+ require medical assistance
~ require assistance | C'est la lettre V.
~ no | C'est la lettre N.
~ do not land here | Les croix d'aérodrome ont ce sens, pas les signaux de survivants.
e X pour assistance médicale. V pour assistance simple.
? Cinq signes suffisent, lisibles du ciel et sans langue commune. Ils doivent mesurer au moins 2,5 m et contraster avec le sol.
- L'avion répond qu'il a compris en battant des ailes de jour, ou par deux appels de phares la nuit.
! V : aide. X : blessés. Y : oui. N : non. Flèche : on part par là.
@ sar
v b | Survivors have laid out a large V on the ground. It means:
+ require assistance
~ require medical assistance | C'est X.
~ yes, affirmative | C'est Y.
~ we are proceeding in this direction | C'est une flèche.
e V demande de l'aide, sans blessé grave signalé.
# al30 | 11 | The transponder code for unlawful interference is:
+ 7500
~ 7600 | Panne de communication.
~ 7700 | Urgence générale.
~ 7601 | Panne radio avec poursuite en VMC.
e 7500 : détournement ou menace à bord.
? Le code peut être affiché sans que l'agresseur le remarque. Le contrôleur te demande une confirmation neutre. Si tu ne réponds pas, il considère l'alerte comme réelle.
- La sûreté, security, relève de l'Annexe 17. L'accès au poste est fermé et surveillé de la fermeture à l'ouverture des portes.
! 75 on me détourne, 76 je n'entends plus, 77 je suis en urgence.
v b | A controller asks: "Confirm squawking seven five zero zero?" You did NOT intend it. You should:
+ say that it was an error and set the assigned code
~ stay silent and set the assigned code | Le silence confirme l'intervention illicite.
~ answer "affirm" and wait | Tu confirmerais un détournement.
~ switch the transponder to standby | Tu ferais disparaître les données radar et inquiéterais encore plus.
e En passant de 2700 à 7500 on peut traverser un code d'urgence : mets-toi en attente pour changer si besoin.
# al31 | 13 | Under ICAO Annex 13, the sole objective of an accident investigation is:
+ the prevention of accidents and incidents
~ to establish blame | Le texte l'exclut expressément.
~ to fix the liability of the carrier | C'est le rôle des tribunaux et des assureurs.
~ to support the criminal prosecution | L'enquête judiciaire est distincte.
e Prévention, sans recherche de faute ni de responsabilité.
? Les témoins ne parlent librement que si leurs paroles ne servent pas à les punir. Séparer les deux enquêtes protège la source d'information.
- L'État d'occurrence ouvre l'enquête. Les États d'immatriculation, de l'exploitant, de conception et de construction peuvent désigner un représentant accrédité.
! But unique : la prévention. Qui ouvre l'enquête : l'État où c'est arrivé.
v b | An accident happens in State X to an aeroplane registered in State Y. Who institutes the investigation?
+ State X, the State of Occurrence
~ State Y, the State of Registry | Il participe par un représentant accrédité. Il n'ouvre l'enquête que si l'accident a lieu hors du territoire de tout État.
~ ICAO | L'OACI reçoit les rapports, elle n'enquête pas.
~ the State of the Manufacturer | Il participe, il ne dirige pas d'office.
e L'État d'occurrence peut déléguer l'enquête à un autre État.
# al32 | 13 | A passenger dies in hospital from injuries received in a hard landing. For statistics, this is a fatal injury if death occurs within:
+ 30 days
~ 7 days | Trop court : 7 jours servent à définir l'hospitalisation d'une blessure grave.
~ 48 hours | 48 heures est le seuil d'hospitalisation d'une blessure grave.
~ 12 months | Trop long, la définition est uniforme à 30 jours.
e Blessure mortelle : décès dans les 30 jours suivant l'accident.
? Il faut une limite commune pour comparer les chiffres entre pays.
- Blessure grave : plus de 48 heures d'hospitalisation, commençant dans les 7 jours, fractures autres que doigts, orteils ou nez, lésion d'organe interne, brûlures étendues.
- Accident : mort ou blessure grave, dommage structurel sérieux, avion disparu ou inaccessible, entre l'embarquement et le débarquement.
! 30 jours : mortel. 48 heures d'hôpital : grave.
v b | Which event is an accident under Annex 13?
+ structural damage requiring major repair, with no injuries
~ an engine failure where damage is limited to that engine | Dommage limité au moteur : exclu de la définition d'accident.
~ a near miss requiring an avoiding manoeuvre | C'est un incident grave.
~ a passenger with a self-inflicted injury | Les blessures que la personne s'inflige sont exclues.
e Un dommage structurel sérieux suffit, même sans blessé.
v c | Under the EU occurrence reporting regulation of 2014, a mandatory occurrence report must be made by the crew within:
+ 72 hours of becoming aware of the occurrence
~ 24 hours of becoming aware of the occurrence | Plus sévère que le texte.
~ 7 days of the end of the flight | Trop long.
~ 30 days of the end of the flight | 30 jours concernent la suite donnée par l'organisation.
e 72 heures pour la personne, puis 72 heures pour l'organisation vers l'autorité.
`);
