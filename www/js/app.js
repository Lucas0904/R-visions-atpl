{
'use strict';
const $=s=>document.querySelector(s),DAY=864e5,main=$('main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const md=s=>esc(s).replace(/(\d) (?=\d{3}(?!\d)|°|%|(?:kt|ft|NM|hPa|km|kg|min|MHz|GHz|kHz|[mshKLV])(?![\wÀ-ÿ]))/g,'$1\u00a0').replace(/\[\[(.+?)\|(.+?)\]\]/g,'<span class="frac"><span>$1</span><span>$2</span></span>');
const shuf=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const ls={get(k,d){try{return JSON.parse(localStorage.getItem('atpl.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('atpl.'+k,JSON.stringify(v))}catch{}}};
const S=[...ATPL.subjects].sort((a,b)=>a.id<b.id?-1:1),items=[...ATPL.items.values()],sub=id=>S.find(s=>s.id===id);
const TYPES={img:'Imagés',qcm:'QCM',calc:'Calculs'};
const ORD={mix:'Mélange conseillé',due:'À rafraîchir',neu:'Jamais vues',rnd:'Au hasard'};

/* ---- Mémoire : s = stabilité en jours, t = dernière réponse, k = dernière réussie, n = vues, e = erreurs ---- */
let P=ls.get('progress',{});
const R=p=>1/(1+(Date.now()-p.t)/DAY/(9*p.s)),bucket=it=>{const p=P[it.id];return!p?'neu':p.k&&R(p)>=.9?'ok':'due'};
function grade(id,g){ // 0 raté, 1 deviné, 2 su
 const o=P[id],now=Date.now(),r=o?R(o):0;let s;
 if(!o)s=[1,3,10][g];else if(g===0)s=Math.max(1,o.s*.25);else s=o.s*(1+(g===2?1.5:.3)*Math.min(2,(1-r)/.1));
 if(o&&!o.k&&g===2)s=Math.max(s,2);
 P[id]={s:Math.min(400,+s.toFixed(2)),t:now,k:g>0?1:0,n:(o?.n||0)+1,e:(o?.e||0)+(g===0?1:0)};
 ls.set('progress',P);dirty.add(ATPL.items.get(id).s);push();return P[id].s}
/* ---- Marques : indépendantes des rappels. f = marquée ou non, t = dernier changement ---- */
let F=ls.get('flags',{});
const flagged=()=>items.filter(i=>F[i.id]?.f);
function flag(id){F[id]={f:F[id]?.f?0:1,t:Date.now()};ls.set('flags',F);dirty.add(ATPL.items.get(id).s);push();render()}
const flagBtn=(id,cls='')=>{const on=!!F[id]?.f;return`<button class="flag ${cls}" data-a="flag" data-v="${id}" aria-pressed="${on}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4h11l-2.500 4L17 12H6" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${on?'Marquée':'Marquer'}</button>`};
const when=d=>d<1.5?'demain':d<14?`dans environ ${Math.round(d)} jours`:d<60?`dans environ ${Math.round(d/7)} semaines`:`dans environ ${Math.round(d/30)} mois`;

/* ---- Sauvegarde en ligne : un document par matière, la réponse la plus récente l'emporte ---- */
let db=null,uid=null,busy=false,timer=0,sync='local';const dirty=new Set(),ready=new Set();
let reports=ls.get('reports',[]);
const setSync=s=>{sync=s;const e=$('#sync');if(e)e.textContent=syncText()};
const syncText=()=>({local:'Progression gardée sur cet appareil.',wait:'Synchronisation en cours…',ok:'Progression synchronisée entre tes appareils.',err:'Synchronisation impossible pour l\'instant. Tes réponses restent sur cet appareil.'})[sync];
function push(){if(!db)return;clearTimeout(timer);timer=setTimeout(flush,1200)}
async function flush(){if(busy||!db)return;busy=true;
 try{for(const s of[...dirty]){if(!ready.has(s))continue;dirty.delete(s);const d={},fl={};for(const it of items)if(it.s===s){if(P[it.id])d[it.id]=P[it.id];if(F[it.id])fl[it.id]=F[it.id]}try{await db.doc(`data/users/${uid}/s${s}`).set({items:d,flags:fl})}catch(e){dirty.add(s);throw e}}
  for(const r of reports.filter(r=>!r.sent)){await db.doc('reports/'+r.key).set({item:r.item,text:r.text,question:r.question,t:r.t});r.sent=1;ls.set('reports',reports)}
  if(ready.size===S.length)setSync('ok')}
 catch{setSync('err');timer=setTimeout(flush,20000)}busy=false;if(ready.size&&[...dirty].some(s=>ready.has(s))&&sync!=='err')push()}
// Réunit des marques : la plus récente l'emporte.
function mergeFlags(o){let ch=false;for(const[id,m]of Object.entries(o||{}))if(ATPL.items.has(id)&&Number.isFinite(m?.t)&&m.t<=Date.now()+DAY&&!(F[id]?.t>=m.t)){F[id]={f:m.f?1:0,t:m.t};ch=true}if(ch)ls.set('flags',F);return ch}
(async()=>{try{const[d,u]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);uid=await u?.id();if(!d||!uid)return;db=d;setSync('wait');const to=setTimeout(()=>{if(sync==='wait')setSync('err')},10000);
 for(const s of S)db.doc(`data/users/${uid}/s${s.id}`).onSnapshot(sn=>{const r=sn.data()?.items||{},rf=sn.data()?.flags||{};let ch=mergeFlags(rf),mine=false;
  for(const[id,p]of Object.entries(r)){if(!p||typeof p.t!=='number'||!(p.s>0))continue;if(!P[id]||P[id].t<p.t){P[id]={...p};ch=true}}
  if(!sn.metadata.fromCache){for(const it of items)if(it.s===s.id&&(P[it.id]&&!(r[it.id]?.t>=P[it.id].t)||F[it.id]&&!(rf[it.id]?.t>=F[it.id].t)))mine=true;const first=!ready.has(s.id);ready.add(s.id);if(ready.size===S.length){clearTimeout(to);if(sync!=='ok')setSync('ok')}if(first&&(mine||reports.some(x=>!x.sent))){if(mine)dirty.add(s.id);push()}}
  if(ch){ls.set('progress',P);if(['home','prog','marks'].includes(view))render()}},()=>setSync('err'))}catch{}})();

/* ---- Réglages et séance ---- */
let cfg=Object.assign({subs:S.filter(s=>s.track==='atpl').map(s=>s.id),types:Object.keys(TYPES),n:10,ord:'mix'},ls.get('cfg',{}));cfg.types=cfg.types.filter(t=>TYPES[t]);if(!cfg.types.length)cfg.types=Object.keys(TYPES);
// Si toutes les matières ATPL étaient choisies, une nouvelle matière rejoint la sélection.
{const seen=ls.get('subsSeen',['022','050','062','cpl']),at=S.filter(s=>s.track==='atpl'),neu=at.filter(s=>!seen.includes(s.id));if(neu.length&&at.every(s=>neu.includes(s)||cfg.subs.includes(s.id)))cfg.subs=[...new Set([...cfg.subs,...neu.map(s=>s.id)])];if(neu.length)ls.set('cfg',cfg);ls.set('subsSeen',S.map(s=>s.id))}
let ses=ls.get('session',null),ex=ls.get('exam',null),view='home',exCfg={s:'022',n:20},tick=0;
// hist : questions de la séance dans l'ordre, pos : celle affichée. Les séances d'avant l'historique n'avaient que cur.
function fix(x){if(x?.cur&&!x.hist){x.cur.no=x.i;x.hist=[x.cur];x.pos=0}// Les anciennes cartes éclair n'avaient pas de choix à cliquer : une séance qui en contient est abandonnée.
 if(!x?.hist?.length||x.hist.some(c=>!ATPL.items.has(c.id)||!(c.o||c.letters||c.tap||'num'in c)))return null;delete x.cur;return x}
ses=fix(ses);
const cur=()=>ses?.hist[ses.pos],last=()=>ses.f.n&&ses.i>=ses.f.n&&ses.pos===ses.hist.length-1;
let flash=0;const calm=()=>{clearTimeout(flash);flash=0};
const pool=f=>items.filter(it=>f.ids?f.ids.includes(it.id):f.subs.includes(it.s)&&f.types.includes(it.type)&&(!f.ch||f.ch===it.ch));
// On tire d'abord le type, pour que les exercices imagés sortent aussi souvent que les QCM, bien plus nombreux.
function byType(a){const w={img:3,qcm:4,calc:1.5},t=[...new Set(a.map(i=>i.type))];let x=Math.random()*t.reduce((n,k)=>n+w[k],0);const k=t.find(k=>(x-=w[k])<0)||t[0];return shuf(a.filter(i=>i.type===k))[0].id}
// Les formulations d'une même notion ne se suivent pas : on écarte les notions des 12 dernières questions quand il reste autre chose.
const notion=id=>ATPL.items.get(id).n||id;
function spaced(c){const last=new Set(ses.asked.slice(-12).map(notion)),l=c.filter(it=>!last.has(notion(it.id)));return l.length?l:c}
// Après une erreur, la question revient de préférence sous une autre formulation.
function again(id,p){const o=p.filter(i=>i.id!==id&&notion(i.id)===notion(id)&&!ses.asked.includes(i.id));return o.length?shuf(o)[0].id:id}
function nextId(){const f=ses.f,seen=new Set(ses.asked);
 const rq=ses.redo.find(r=>r.at<=ses.i);if(rq){ses.redo=ses.redo.filter(r=>r!==rq);return again(rq.id,pool(f))}
 let c=pool(f);let fresh=c.filter(it=>!seen.has(it.id));
 fresh=spaced(fresh);
 if(f.ids||f.ord==='due'||f.ord==='neu'){const b=f.ids?fresh:fresh.filter(it=>bucket(it)===f.ord);if(b.length)return f.ord==='due'&&!f.ids?b.sort((a,z)=>R(P[a.id])-R(P[z.id]))[0].id:byType(b);return ses.redo.length?ses.redo.shift().id:null}
 if(fresh.length)c=fresh;else c=c.filter(it=>!ses.asked.slice(-Math.min(12,c.length-1)||undefined).includes(it.id)||c.length===1);
 if(f.ord==='rnd')return byType(c);
 const g={due:[],neu:[],ok:[]};c.forEach(it=>g[bucket(it)].push(it));g.due=shuf(g.due).sort((a,z)=>R(P[a.id])-R(P[z.id])).slice(0,6);
 const x=Math.random(),o=x<.55?['due','neu','ok']:x<.9?['neu','due','ok']:['ok','due','neu'];return byType(g[o.find(k=>g[k].length)])}
function build(id){const it=ATPL.items.get(id),q=it.make();if(q.o){if(it.type==='qcm')q.src=[...q.o];const ok=q.o[0];q.o=shuf([...new Set(q.o)]);q.ok=q.o.indexOf(ok)}return{id,...q}}
function start(f){ses={f:{...cfg,...f},i:0,good:0,asked:[],redo:[],log:[],hist:[],pos:-1};advance()}
function advance(){calm();const n=ses.f.n,id=n&&ses.i>=n?null:nextId();if(!id)return done();ses.asked.push(id);ses.i++;ses.hist.push({...build(id),no:ses.i});if(ses.hist.length>40)ses.hist.shift();ses.pos=ses.hist.length-1;show()}
const show=()=>{view='quiz';saveSes();render();scrollTo(0,0)};
// Avancer ou reculer. Une question passée sans réponse n'est pas notée et reste accessible en arrière.
function move(d){if(view==='exam'){if(ex&&!ex.end&&ex.qs[ex.i+d]){ex.i+=d;saveEx();render();scrollTo(0,0)}return}
 if(view!=='quiz'||!cur())return;calm();if(ses.hist[ses.pos+d]){ses.pos+=d;return show()}if(d>0){if(!last())advance();else if(cur().done)done()}}
const saveSes=()=>ls.set('session',ses?.over?null:ses);
function answer(a){const c=cur();if(c.done)return;let ok;
 if(c.o)ok=a===c.ok;else if(c.letters)ok=a===c.ok;else if('num'in c)ok=Math.abs(a-c.num)<=c.tol;else if(c.tap)ok=Math.hypot(a[0]-c.tap[0],a[1]-c.tap[1])<=c.tap[2];
 c.done=1;c.a=a;c.good=ok;settle(c,ok&&!c.peek?2:0);
 // Juste : on laisse voir la réponse un instant, puis question suivante.
 if(ok){flash=setTimeout(()=>{flash=0;if(view==='quiz'&&cur()===c)move(1)},750);render()}else $('.res,.opts,.let,.ans,#fb')?.scrollIntoView({block:'start'})}
function settle(c,g){c.prev=P[c.id]?{...P[c.id]}:null;c.next=grade(c.id,g);c.g=g;if(g){ses.good++}else if(!ses.f.n||ses.i<ses.f.n)ses.redo.push({id:c.id,at:ses.i+4});ses.log.push([c.id,g]);saveSes();render()}
function done(){calm();view='end';ses.over=1;saveSes();render();scrollTo(0,0)}

/* ---- Rendu ---- */
const arrow=(d,on)=>`<button class="arr" data-a="move" data-v="${d}" aria-label="Question ${d<0?'précédente':'suivante'}" ${on?'':'disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const head=(it,l,r,back,fwd)=>`<div class="qh"><button class="txt" data-a="stop">${l}</button><b>${r}</b><div class="arrs">${arrow(-1,back)}${arrow(1,fwd)}</div>${flagBtn(it.id)}<span>${esc(sub(it.s).fr)}, ${esc(sub(it.s).ch[it.ch])}</span></div>`;
const unit=(v,u)=>String(v).replace('.',',').replace('-','−')+(u==='°'?'':' ')+u;
const numRes=c=>`<p class="res ${c.good?'good':'bad'}">${c.a==null?'Sans réponse.':`Ta réponse : ${esc(unit(c.a,c.unit))}.`} Attendu : ${unit(Math.abs(c.num)<100&&Math.abs(c.num-Math.round(c.num))>.04?c.num.toFixed(1):Math.round(c.num),c.unit)}</p>`;
const optsHtml=(c,sel,show)=>c.o?`<div class="opts">${c.o.map((o,i)=>`<button data-a="opt" data-v="${i}" class="${show?(i===c.ok?'good':i===sel?'bad':'dim'):i===sel?'sel':''}" ${show?'disabled':''}><b class="k">${'ABCD'[i]}</b><span>${md(o)}${show&&i===c.ok?'<i>Bonne réponse</i>':show&&i===sel?'<i>Ta réponse</i>':''}</span></button>`).join('')}</div>`
 :c.letters?`<div class="let">${c.letters.map(l=>`<button data-a="let" data-v="${l}" class="${show?(l===c.ok?'good':l===sel?'bad':'dim'):l===sel?'sel':''}" ${show?'disabled':''}>${l}</button>`).join('')}</div>`
 :'num'in c?(show?numRes(c):`<form id="nf"><label for="num">Ta réponse, en ${c.unit}</label><div>${c.neg?'<button type="button" class="sec" data-a="sign" id="sign" aria-label="Changer le signe">±</button>':''}<input id="num" inputmode="decimal" autocomplete="off" value="${sel??''}"><button class="pri">Valider</button></div></form>`):'';
const figHtml=(c,show,sel)=>{const f=show&&c.after?c.after:c.fig;return f?`<div class="fig ${c.letters&&!show?'live':''} ${c.fig.includes('class="two"')?'wide':''}" ${show&&c.letters?`data-ok="${c.ok}"`:''}>${f}</div>`:''};
// Un exercice chiffré donne ses étapes séparées par des retours à la ligne.
const short=s=>{const a=s.split('\n');return a.length>1?`<ol class="steps">${a.map(x=>`<li>${md(x)}</li>`).join('')}</ol>`:`<p>${md(s)}</p>`};
function lesson(c){const l=ATPL.lessons.get(c.id);if(!l)return'';const ps=a=>a.map(x=>`<p>${md(x)}</p>`).join(''),it=ATPL.items.get(c.id);
 const src=c.src||(it.type==='qcm'?it.make().o:null),mine=c.o&&typeof c.a==='number'?c.o[c.a]:null;
 const wr=src?src.slice(1).map((o,i)=>[o,l.x[i]]).filter(w=>w[1]).sort((a,b)=>(b[0]===mine)-(a[0]===mine)):[];
 return`<div class="lesson">${l.why.length?`<h4>Pourquoi</h4>${ps(l.why)}`:''}${l.fig&&ATPL.sch[l.fig]?`<div class="sch">${ATPL.sch[l.fig](c)}</div>`:''}${l.from.length?`<h4>D'où ça vient</h4>${ps(l.from)}`:''}${l.terms.length?`<ul class="terms">${l.terms.map(x=>`<li>${md(x)}</li>`).join('')}</ul>`:''}${wr.length?`<h4>Pourquoi pas les autres</h4><ul class="wrong">${wr.map(([o,w])=>`<li><b>${md(o)}</b>${o===mine?' <small>ta réponse</small>':''}<br>${md(w)}</li>`).join('')}</ul>`:''}${l.keep.length?`<h4>À retenir</h4>${ps(l.keep)}`:''}</div>`}
const refer=it=>it.s==='cpl'?`Test CPL, ${esc(sub('cpl').ch[it.ch])}.`:`Matière ${it.s}, chapitre ${it.ch} du programme.`;
const feedback=c=>`<div id="fb" class="${c.g?'good':'bad'}"><h3>${c.g===2?'Juste':c.good?'Juste, avec l\'explication sous les yeux':'À revoir'}</h3>${short(c.ex)}${lesson(c)}<p class="meta">${refer(ATPL.items.get(c.id))} Prochain rappel ${when(c.next)}.</p>
 <div class="row foot"><button class="pri" data-a="next" id="next">${last()?'Voir le bilan':'Suivant'}</button><button class="txt" data-a="report" data-v="${c.id}">Signaler une erreur</button></div></div>`;
function quiz(){const c=cur(),it=ATPL.items.get(c.id),before=ses.hist[ses.pos-1];let body;
 body=`<h2>${md(c.q)}</h2>${optsHtml(c,c.a,c.done)}${c.done?(flash?'<p class="flash" role="status">Juste</p>':feedback(c)):`<button class="txt" data-a="peek" aria-expanded="${!!c.peek}">${c.peek?'Masquer l\'explication':'Voir l\'explication'}</button>${c.peek===1?`<div id="fb" class="peek"><p class="meta">Explication ouverte avant la réponse : la question reviendra bientôt.</p>${short(c.ex)}${lesson(c)}</div>`:''}`}`;
 const strip=!c.done&&before?.good&&before.g===2?`<div class="prevq"><b>Juste.</b> <button class="txt" data-a="move" data-v="-1">Revoir l'explication</button> ${flagBtn(before.id)}</div>`:'';
 return`<section class="quiz">${head(it,'Arrêter',ses.f.n?`${c.no} sur ${ses.f.n}`:`Question ${c.no}`,ses.pos>0,!last()||c.done)}${strip}<div class="qa ${c.fig?'has':''}">${figHtml(c,c.done,c.a)}<div>${body}</div></div></section>`}
const cnt=a=>{const g={ok:0,due:0,neu:0};a.forEach(it=>g[bucket(it)]++);return g};
const bar=g=>{const t=g.ok+g.due+g.neu||1;return`<div class="bar" role="img" aria-label="${g.ok} solides, ${g.due} à rafraîchir, ${g.neu} jamais vues"><i class="ok" style="width:${g.ok/t*100}%"></i><i class="due" style="width:${g.due/t*100}%"></i></div>`};
const chips=(name,list,cur)=>`<div class="chips">${list.map(([v,l,x])=>`<button data-a="${name}" data-v="${v}" aria-pressed="${Array.isArray(cur)?cur.includes(v):cur===v}">${l}${x?`<small>${x}</small>`:''}</button>`).join('')}</div>`;
const horizon=`<svg class="hz" viewBox="0 0 1200 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="rotate(-6 600 190)"><rect x="-200" y="-300" width="1600" height="490" fill="#1b83d8"/><rect x="-200" y="190" width="1600" height="400" fill="#8a5526"/><path d="M-200 190H1400" stroke="#fff" stroke-width="4"/>${[-1,1,2].map(i=>`<path d="M${600-(i%2?34:66)} ${190+i*38}H${600+(i%2?34:66)}" stroke="#fff" stroke-width="3" opacity=".9"/>`).join('')}</g><path d="M440 184h96v24h-14v-11h-82zM760 184h-96v24h14v-11h82zM593 183h14v14h-14z" fill="#111" stroke="#fff" stroke-width="2"/></svg>`;
function home(){const av=pool(cfg),g=cnt(av),tr=[['atpl','ATPL'],['cpl','CPL']].filter(([k])=>S.some(s=>s.track===k)),num=cfg.ord==='due'?g.due:cfg.ord==='neu'?g.neu:av.length;
 return`<header class="top">${horizon}<h1>Révision ATPL</h1></header><section class="set">
 ${ses&&!ses.over?`<div class="resume"><p>Une séance est en pause à la question ${cur().no}${ses.f.n?' sur '+ses.f.n:''}.</p><button class="sec" data-a="resume">Reprendre</button></div>`:''}
 <div class="cols"><div>${tr.map(([k,l])=>`<h2>${tr.length>1?({atpl:'Matières ATPL',cpl:'Parcours CPL'})[k]:'Matières'}</h2>${chips('sub',S.filter(s=>s.track===k).map(s=>[s.id,s.fr,items.filter(i=>i.s===s.id).length+' exercices']),cfg.subs)}`).join('')}<h2>Exercices</h2>${chips('type',Object.entries(TYPES),cfg.types)}</div>
 <div><h2>Priorité</h2>${chips('ord',Object.entries(ORD),cfg.ord)}<h2>Nombre de questions</h2>${chips('n',[['5','5'],['10','10'],['20','20'],['0','Sans fin']],String(cfg.n))}
 <div class="gob"><button class="pri big" data-a="go" ${num?'':'disabled'}>${num?'Commencer':av.length?(cfg.ord==='due'?'Rien à rafraîchir':'Tout a déjà été vu'):'Choisis une matière et un exercice'}</button></div><p class="meta">${g.due?`${g.due} à rafraîchir, `:''}${g.neu} jamais vues dans ta sélection. Tu peux t'arrêter à tout moment.</p></div></div></section>`}
function prog(){const err=items.filter(i=>P[i.id]&&!P[i.id].k),seen=items.filter(i=>P[i.id]).length;
 return`<section class="page"><h1>Progrès</h1><p>${seen?`${seen} exercice${seen>1?'s':''} vu${seen>1?'s':''} sur ${items.length}.`:'Tes résultats apparaîtront ici dès la première question.'} <span id="sync">${syncText()}</span></p>
 ${err.length?`<div class="resume"><p>${err.length} exercice${err.length>1?'s':''} à revoir.</p><button class="pri" data-a="errs">Revoir</button></div>`:''}
 <p class="key"><i class="ok"></i>Solide <i class="due"></i>À rafraîchir <i class="neu"></i>Jamais vu</p>
 <div class="subs">${S.map(s=>{const its=items.filter(i=>i.s===s.id),g=cnt(its);return`<article><h2>${s.track==='cpl'?'':s.id+' '}${s.fr}</h2><p class="big3"><b>${g.ok}</b> solide${g.ok>1?'s':''} <b>${g.due}</b> à rafraîchir <b>${g.neu}</b> jamais vu${g.neu>1?'s':''}</p>${bar(g)}<ul>${Object.entries(s.ch).sort().map(([c,l])=>{const x=its.filter(i=>i.ch===c);return x.length?`<li><button data-a="chap" data-v="${s.id}|${c}"><span>${esc(l)}</span>${bar(cnt(x))}<span class="go">Réviser</span></button></li>`:''}).join('')}</ul></article>`}).join('')}</div>
 ${PWA.standalone?backup():''}
 <p class="meta">Les 13 matières du programme ATPL sont là. Sources et points non confirmés : <a href="https://github.com/${PWA.repo}/blob/main/VERIFICATION.md" target="_blank" rel="noopener">vérification du contenu</a>. Un exercice est solide quand ta dernière réponse était juste et que tu as de bonnes chances de t'en souvenir encore.</p></section>`}
/* ---- Questions marquées ---- */
let fSub=[];
const marks=()=>flagged().filter(i=>!fSub.length||fSub.includes(i.s));
function marksPage(){const all=flagged(),by=S.map(s=>[s.id,s.fr,all.filter(i=>i.s===s.id).length]).filter(x=>x[2]);fSub=fSub.filter(v=>by.some(b=>b[0]===v));const l=marks();
 return`<section class="page"><h1>Questions marquées</h1>${all.length?`${chips('fsub',[['','Toutes',String(all.length)],...by.map(([v,n,c])=>[v,n,String(c)])],fSub.length?fSub:[''])}
 <div class="row"><button class="pri big" data-a="fgo">${l.length>1?`Réviser ces ${l.length} questions`:'Réviser cette question'}</button></div><ul class="list marks">${l.map(i=>`<li><button class="txt" data-a="fone" data-v="${i.id}">${md(i.name)}</button><small>${esc(sub(i.s).fr)}, ${esc(sub(i.s).ch[i.ch])}</small>${flagBtn(i.id)}</li>`).join('')}</ul>`:'<p>Aucune question marquée. Pendant une séance ou dans la correction d\'un examen, touche « Marquer » pour retrouver la question ici.</p>'}</section>`}
const issue=r=>`https://github.com/${PWA.repo}/issues/new?title=${encodeURIComponent('Question '+r.item)}&body=${encodeURIComponent(`Question ${r.item} : ${r.question}\n\n${r.text||'(sans commentaire)'}`)}`;
function backup(){return`<h2>Sauvegarde</h2><p>La progression reste dans cette appli. Exporte-la pour la garder ou la passer d'un appareil à l'autre : l'import fusionne les deux et garde la réponse la plus récente.</p><div class="row"><button class="sec" data-a="export">Exporter</button><label class="sec filebtn">Importer<input type="file" id="imp" accept=".json,application/json"></label><span id="impmsg" role="status"></span></div>${reports.length?`<h2>Questions signalées</h2><ul class="list">${reports.map(r=>`<li>${esc(r.question)}<small>${esc(r.text)}</small><a href="${esc(issue(r))}" target="_blank" rel="noopener">Envoyer sur GitHub</a></li>`).join('')}</ul>`:''}`}
// Fusion d'une sauvegarde : on ne garde que des entrées bien formées et connues, la plus récente l'emporte.
function merge(d){let n=0;for(const[id,p]of Object.entries(d?.progress||{})){if(!ATPL.items.has(id)||!p||![p.s,p.t,p.n,p.e].every(Number.isFinite)||p.s<=0||p.t>Date.now()+DAY)continue;if(!P[id]||P[id].t<p.t){P[id]={s:p.s,t:p.t,k:p.k?1:0,n:p.n,e:p.e};n++}}ls.set('progress',P);if(mergeFlags(d?.flags))n++;return n}
function end(){const l=ses.log,g=l.filter(x=>x[1]).length,bad=[...new Set(l.filter(x=>!x[1]).map(x=>x[0]))];const left=ses.hist.filter(c=>!c.done).length;return`<section class="page end"><h1>${l.length?`${g} bonne${g>1?'s':''} réponse${g>1?'s':''} sur ${l.length}`:'Séance arrêtée'}</h1>${bad.length?`<h2>À revoir</h2><ul class="list">${bad.map(id=>{const i=ATPL.items.get(id);return`<li>${esc(i.name)}<small>${esc(sub(i.s).fr)}</small>${flagBtn(id)}</li>`}).join('')}</ul>`:l.length?'<p>Aucune erreur dans cette séance.</p>':''}${left?`<p>${left} question${left>1?'s':''} sans réponse, non notée${left>1?'s':''}.</p>`:''}<div class="row">${bad.length?'<button class="pri" data-a="redo">Refaire ces questions</button>':''}<button class="${bad.length?'sec':'pri'}" data-a="again">Nouvelle séance</button><button class="sec" data-a="review">Relire les questions</button><button class="txt" data-a="tab" data-v="home">Accueil</button></div></section>`}

/* ---- Examen blanc ---- */
const exMin=(s,n)=>Math.round(s.min/s.nq*n);
function exam(){if(!ex){const s=sub(exCfg.s);return`<section class="page"><h1>Examen blanc</h1><p>Pas de correction avant la fin, au rythme du vrai examen. Il faut 75 % pour réussir.</p><h2>Matière</h2>${chips('exs',S.filter(s=>s.track==='atpl').map(s=>[s.id,s.fr]),exCfg.s)}<h2>Longueur</h2>${chips('exn',[10,20,40].map(n=>[String(n),`${n} questions`,`${exMin(s,n)} min`]),String(exCfg.n))}<button class="pri big" data-a="exgo">Commencer l'examen</button><p class="meta">Le vrai examen compte ${s.nq} questions en ${Math.floor(s.min/60)} h ${String(s.min%60).padStart(2,'0')}.</p></section>`}
 if(ex.end){const g=ex.qs.filter(q=>q.good).length,p=Math.round(g/ex.qs.length*100);return`<section class="page end"><h1>${p} %, ${p>=75?'réussi':'sous les 75 %'}</h1><p>${g} bonne${g>1?'s':''} réponse${g>1?'s':''} sur ${ex.qs.length} en ${esc(sub(ex.s).fr)}.</p><div class="row"><button class="pri" data-a="exnew">Nouvel examen</button></div><h2>Correction</h2>${ex.qs.map((c,i)=>`<details ${c.good?'':'open'}><summary>${i+1}. ${c.good?'Juste':c.a==null?'Sans réponse':'Faux'} : ${esc(ATPL.items.get(c.id).name)}</summary><div class="qa ${c.fig?'has':''}">${figHtml(c,1,c.a)}<div>${ATPL.items.get(c.id).name===c.q?'':`<h3>${md(c.q)}</h3>`}${optsHtml(c,c.a,1)}${short(c.ex)}${lesson(c)}${flagBtn(c.id)} <button class="txt" data-a="report" data-v="${c.id}">Signaler une erreur</button></div></div></details>`).join('')}</section>`}
 const c=ex.qs[ex.i],it=ATPL.items.get(c.id);return`<section class="quiz">${head(it,'Quitter',`${ex.i+1} sur ${ex.qs.length}, <span id="clock"></span>`,ex.i>0,ex.i<ex.qs.length-1)}<div class="qa ${c.fig?'has':''}">${figHtml(c,0,c.a)}<div><h2>${md(c.q)}</h2>${optsHtml(c,c.a,0)}${c.tap?`<p class="meta">${c.a?'Position enregistrée. Touche la carte pour la changer.':'Touche la carte pour placer ta position.'}</p>`:''}${'num'in c&&c.a!=null?'<p class="meta">Réponse enregistrée.</p>':''}<div class="row"><button class="sec" data-a="exmove" data-v="-1" ${ex.i?'':'disabled'}>Précédente</button>${ex.i<ex.qs.length-1?'<button class="pri" data-a="exmove" data-v="1">Suivante</button>':'<button class="pri" data-a="exend">Terminer</button>'}</div><div class="nums">${ex.qs.map((q,i)=>`<button data-a="exat" data-v="${i}" class="${i===ex.i?'cur':q.a!=null?'has':''}" aria-label="Question ${i+1}">${i+1}</button>`).join('')}</div></div></div></section>`}
// Une question par notion ; les reformulations complètent seulement si la matière a moins de notions que demandé.
function exStart(){const vu=new Set(),l=shuf(items.filter(i=>i.s===exCfg.s)),u=l.filter(i=>!vu.has(notion(i.id))&&vu.add(notion(i.id))),p=[...u,...l.filter(i=>!u.includes(i))].slice(0,+exCfg.n);ex={s:exCfg.s,i:0,qs:p.map(i=>build(i.id)),dl:Date.now()+exMin(sub(exCfg.s),p.length)*6e4};saveEx();render()}
const saveEx=()=>ls.set('exam',ex);
function exEnd(){if(!ex||ex.end)return;ex.qs.forEach(c=>{const a=c.a;c.good=a!=null&&(c.o||c.letters?a===c.ok:'num'in c?Math.abs(a-c.num)<=c.tol:Math.hypot(a[0]-c.tap[0],a[1]-c.tap[1])<=c.tap[2]);if(a!=null)grade(c.id,c.good?2:0)});ex.end=1;saveEx();if(view==='exam'){render();scrollTo(0,0)}}
function clock(){if(!ex||ex.end)return;const l=ex.dl-Date.now();if(l<=0)return exEnd();const e=$('#clock');if(e)e.textContent=`${Math.floor(l/6e4)}:${String(Math.floor(l/1e3)%60).padStart(2,'0')}`}
setInterval(clock,1000);

function render(){if(view!=='quiz')calm();main.innerHTML={home,quiz,prog,end,exam,marks:marksPage}[view]();document.body.dataset.v=view==='exam'&&ex&&!ex.end?'quiz':view;
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.v===(view==='end'||view==='quiz'?'home':view)?'page':'false'));
 main.querySelectorAll('.fig[data-ok]').forEach(f=>f.querySelectorAll('.hot').forEach(h=>h.classList.add(h.dataset.z===f.dataset.ok?'good':'dim')));
 const c=view==='quiz'?cur():view==='exam'&&ex&&!ex.end?ex.qs[ex.i]:null;
 if(c?.tap&&c.a){const s=main.querySelector('.fig svg');s.insertAdjacentHTML('beforeend',`<circle cx="${c.a[0]}" cy="${c.a[1]}" r="8" fill="${c.done?(c.good?'#1c8c3c':'#d0271d'):'#c2189b'}" stroke="#fff" stroke-width="2.5"/>`)}
 if(view==='exam'&&c?.letters&&c.a)main.querySelector(`.hot[data-z="${c.a}"]`)?.classList.add('good');clock()}
const give=v=>{if(view==='quiz')return answer(v);const c=ex.qs[ex.i];c.a=v;saveEx();render()};

const tog=(a,v)=>a.includes(v)?a.filter(x=>x!==v):[...a,v];
const acts={async export(){const f=new File([JSON.stringify({app:'revision-atpl',v:1,date:new Date().toISOString(),progress:P,flags:F},null,1)],'revision-atpl-sauvegarde.json',{type:'application/json'});try{if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},tab(v){if(view==='quiz'&&ses)saveSes();view=v;render();scrollTo(0,0)},
 sub(v){cfg.subs=tog(cfg.subs,v)},type(v){cfg.types=tog(cfg.types,v)},ord(v){cfg.ord=v},n(v){cfg.n=+v},
 go(){start({})},resume(){show()},review(){show()},move(v){move(+v)},peek(){const c=cur();c.peek=c.peek===1?2:1;saveSes();const y=scrollY;render();scrollTo(0,y)},chap(v){const[s,ch]=v.split('|');start({subs:[s],ch,types:Object.keys(TYPES),ord:'mix',n:Math.min(10,items.filter(i=>i.s===s&&i.ch===ch).length)})},
 errs(){const ids=items.filter(i=>P[i.id]&&!P[i.id].k).map(i=>i.id);start({ids,n:0})},redo(){start({ids:[...new Set(ses.log.filter(x=>!x[1]).map(x=>x[0]))],n:0})},again(){start(ses.f.ids?{}:ses.f)},
 stop(){if(view==='exam'){view='home';render()}else if(ses.log.length){done()}else{ses=null;ls.set('session',null);view='home';render()}},
 opt(v){give(+v)},let(v){give(v)},sign(){const i=$('#num');i.value=i.value.startsWith('-')?i.value.slice(1):'-'+i.value;i.focus()},
 next(){move(1)},flag(id){const y=scrollY;flag(id);scrollTo(0,y)},fsub(v){fSub=v===''?[]:tog(fSub,v);render()},fgo(){start({ids:shuf(marks()).map(i=>i.id),n:0})},fone(id){start({ids:[id],n:0})},exs(v){exCfg.s=v},exn(v){exCfg.n=+v},exgo(){exStart()},exmove(v){move(+v)},exat(v){ex.i=+v;saveEx();render()},exend(){const m=ex.qs.filter(q=>q.a==null).length;if(m&&!ex.ask){ex.ask=1;const b=$('[data-a=exend]');b.textContent=`Terminer avec ${m} sans réponse`;return}exEnd()},exnew(){ex=null;saveEx();render()},
 report(v){rep=v;$('#rq').textContent=ATPL.items.get(v).name;$('#rt').value='';$('#rep').showModal()}};
let rep=null;
document.addEventListener('click',e=>{const h=e.target.closest('.live .hot');if(h)return give(h.dataset.z);
 const s=e.target.closest('svg[data-tap]');if(s){const c=view==='quiz'?cur():ex.qs[ex.i];if(c.done)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());return give([+p.x.toFixed(1),+p.y.toFixed(1)])}
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;acts[a](b.dataset.v);
 if(['sub','type','ord','n'].includes(a)){ls.set('cfg',cfg);const y=scrollY;render();scrollTo(0,y);main.querySelector(`[data-a="${a}"][data-v="${b.dataset.v}"]`)?.focus({preventScroll:true})}else if(a==='exs'||a==='exn')render()});
document.addEventListener('keydown',e=>{
 // Flèches : question précédente ou suivante, sauf pendant la saisie d'un nombre ou d'un texte.
 if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&!$('#rep').open&&(e.target.id==='num'||!e.target.value)&&(view==='quiz'||view==='exam'&&ex&&!ex.end)){e.preventDefault();return move(e.key==='ArrowLeft'?-1:1)}
 // Réponse chiffrée : on tape sans toucher le champ. Une fois le premier caractère écrit, le champ prend le relais s'il obtient le focus.
 const nb=$('#num'),plain=!e.metaKey&&!e.ctrlKey&&!e.altKey&&!$('#rep').open&&!/INPUT|TEXTAREA/.test(e.target.tagName);
 if(nb&&plain&&(/^[0-9.,−-]$/.test(e.key)||e.key==='Backspace')){e.preventDefault();if(e.key==='Backspace')nb.value=nb.value.slice(0,-1);else if(/[−-]/.test(e.key)){if(!nb.value)nb.value='-'}else nb.value+=e.key;nb.focus({preventScroll:true});return}
 // Entrée : valider le nombre, puis passer à la question suivante.
 if(e.key==='Enter'&&plain&&!e.repeat&&!e.target.closest?.('button,a,summary,.hot')){if(nb&&nb.value){e.preventDefault();return $('#nf').requestSubmit()}
  if(view==='quiz'&&cur()?.done&&!flash||view==='exam'&&ex&&!ex.end&&ex.qs[ex.i].a!=null){e.preventDefault();return move(1)}}
 // A, B, C, D : choisir une réponse, en séance comme en examen.
 const li='abcd'.indexOf(e.key.toLowerCase());
 if(e.key.length===1&&li>=0&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat&&!$('#rep').open&&!/INPUT|TEXTAREA/.test(e.target.tagName)){const c=view==='quiz'?cur():view==='exam'&&ex&&!ex.end?ex.qs[ex.i]:null;
  if(c&&!c.done){const l='ABCD'[li];if(c.o&&c.o[li]!=null)give(li);else if(c.letters?.includes(l))give(l)}return}
 if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('.live .hot')){e.preventDefault();give(e.target.closest('.hot').dataset.z)}});
document.addEventListener('submit',e=>{if(e.target.id==='nf'){e.preventDefault();const v=$('#num').value.replace(/[\s\u202f\u00a0]/g,'').replace(',','.').replace('−','-');if(v===''||isNaN(v)){$('#num').focus();return}give(+v)}
 if(e.target.id==='rf'){e.preventDefault();const t=Date.now();reports.push({key:rep+'-'+t,item:rep,question:ATPL.items.get(rep).name,text:$('#rt').value.trim().slice(0,1000),t});ls.set('reports',reports);push();$('#rep').close();const b=main.querySelector(`[data-a=report][data-v="${rep}"]`);if(b){b.textContent='Signalée';b.disabled=true}}});
document.addEventListener('change',async e=>{if(e.target.id!=='imp'||!e.target.files[0])return;let m;try{const d=JSON.parse(await e.target.files[0].text());if(d?.app!=='revision-atpl')throw 0;const n=merge(d);render();m=n?`${n} exercice${n>1?'s':''} mis à jour.`:'Rien de plus récent dans ce fichier.'}catch{m='Ce fichier n\'est pas une sauvegarde de l\'appli.'}$('#impmsg').textContent=m});
$('#rc').onclick=()=>$('#rep').close();
const hot=window.claude?.hot;hot?.snapshot(()=>({v:view,ses,rep:$('#rep').open?[rep,$('#rt').value]:null,num:$('#num')?.value}));
const boot=d=>{if(d?.v){if(d.ses)ses=fix(d.ses);view=d.v==='quiz'&&!cur()||d.v==='end'&&!ses?'home':d.v}render();if(d?.num&&$('#num'))$('#num').value=d.num;if(d?.rep){acts.report(d.rep[0]);$('#rt').value=d.rep[1]}};
if(hot?.ready){render();hot.ready(boot)}else boot(hot?.data);
}
