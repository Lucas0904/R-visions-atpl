// Registre commun : matières, questions et générateurs.
window.ATPL={subjects:[],items:new Map(),
 subject(id,fr,en,min,nq,ch,track='atpl'){this.subjects.push({id,fr,en,min,nq,ch,track})},
 add(it){if(this.items.has(it.id))throw Error('id en double '+it.id);this.items.set(it.id,it)},
 // Une majuscule ou un point propre à la bonne réponse la trahirait : même forme pour toutes les réponses.
 qcm(s,rows){rows.forEach(([id,ch,q,o,ex])=>{o=o.map(x=>x.replace(/([a-z]{2})\.$/,'$1'));if(o.some(x=>/^[a-z]{2}/.test(x)||/^an? /.test(x)))o=o.map(x=>/^([A-Z][a-z]+|A) /.test(x)&&!/^(Mach|Mode|Galileo|Doppler|Bernoulli|Coriolis)/.test(x)?x[0].toLowerCase()+x.slice(1):x);this.add({id,s,ch,type:'qcm',name:q,make:()=>({q,o,ex})})})},
 // type : 'img' (exercice imagé) ou 'calc' (réponse chiffrée). make() rend une nouvelle variante à chaque appel.
 // Leçons détaillées, une par exercice. Première lettre de chaque ligne :
 // # id · ? pourquoi · = origine de la formule · - sens d'un terme · x pourquoi un leurre est faux (dans l'ordre des leurres) · ! à retenir · @ schéma
 lessons:new Map(),
 lesson(txt){let l;for(const row of txt.split('\n')){const k=row[0],v=row.slice(2).trim();if(!v)continue;
  if(k==='#'){if(this.lessons.has(v))throw Error('leçon en double '+v);this.lessons.set(v,l={why:[],from:[],terms:[],x:[],keep:[],fig:null})}
  else if(k==='@')l.fig=v;else({'?':l.why,'=':l.from,'-':l.terms,x:l.x,'!':l.keep})[k].push(v)}},
 // Matière écrite d'un bloc, exercice et leçon ensemble. « # id | chapitre | question » ouvre un exercice, « # id » seul une leçon.
 // + bonne réponse · ~ leurre | pourquoi il est faux · e explication courte · les autres lettres comme dans lesson().
 // v b | question : autre formulation du même exercice (id + b), avec ses réponses ; elle partage la leçon et n'est jamais posée juste après.
 // & id : la suite ajoute des formulations à un exercice défini ailleurs.
 bloc(s,txt){let q=null,p=null;const rows=[],les=[],vs=[];for(const row of txt.split('\n')){const k=row[0],v=row.slice(2).trim();if(!v)continue;
  if(k==='#'){const[id,ch,t]=v.split(' | ');les.push('# '+id);q=p=ch?{id,ch,t,o:[]}:null;if(q)rows.push(q);else p={id}}
  else if(k==='&'){p={id:v};q=null}
  else if(k==='v'){const i=v.indexOf(' | ');vs.push(q={id:p.id+v.slice(0,i),n:p.id,t:v.slice(i+3),o:[],x:[]})}
  else if(k==='+')q.o.unshift(v);else if(k==='~'){const i=v.indexOf(' | ');q.o.push(v.slice(0,i));if(q.n)q.x.push(v.slice(i+3));else les.push('x '+v.slice(i+3))}
  else if(k==='e'){if(q.n)q.e=v;else p.e=v}else les.push(row)}
  this.qcm(s,rows.map(r=>[r.id,r.ch,r.t,r.o,r.e]));this.lesson(les.join('\n'));
  for(const r of vs){const b=this.items.get(r.n),l=this.lessons.get(r.n);if(!b||!l)throw Error('formulation sans exercice '+r.id);
   this.qcm(b.s,[[r.id,b.ch,r.t,r.o,r.e||(b.type==='qcm'?b.make().ex:l.keep[0])]]);this.items.get(r.id).n=r.n;this.lessons.set(r.id,{...l,x:r.x})}},
 gen(s,id,ch,type,name,make){this.add({id,s,ch,type,name,make})}
};
// Aides des générateurs. fr(x,k) : nombre à la française avec k décimales.
{const ri=(a,b,st=1)=>a+st*Math.floor(Math.random()*((b-a)/st+1)),shuf=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]),n=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,' ');
ATPL.h={ri,shuf,n,pick:a=>a[Math.floor(Math.random()*a.length)],uniq:a=>[...new Set(a)].slice(0,4),neg:x=>x<0?'−'+Math.abs(x):String(x),sgn:x=>x>0?'+'+x:x<0?'−'+Math.abs(x):'0',
 fr:(x,k=1)=>x.toFixed(k).replace('.',',').replace('-','−')}}
