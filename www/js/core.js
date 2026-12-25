// Registre commun : matières, questions, cartes et générateurs.
window.ATPL={subjects:[],items:new Map(),
 subject(id,fr,en,min,nq,ch,track='atpl'){this.subjects.push({id,fr,en,min,nq,ch,track})},
 add(it){if(this.items.has(it.id))throw Error('id en double '+it.id);this.items.set(it.id,it)},
 qcm(s,rows){rows.forEach(([id,ch,q,o,ex])=>this.add({id,s,ch,type:'qcm',name:q,make:()=>({q,o,ex})}))},
 cards(s,rows){rows.forEach(([id,ch,q,a,ex])=>this.add({id,s,ch,type:'card',name:q,make:()=>({q,a,ex})}))},
 // type : 'img' (exercice imagé) ou 'calc' (réponse chiffrée). make() rend une nouvelle variante à chaque appel.
 // Leçons détaillées, une par exercice. Première lettre de chaque ligne :
 // # id · ? pourquoi · = origine de la formule · - sens d'un terme · x pourquoi un leurre est faux (dans l'ordre des leurres) · ! à retenir · @ schéma
 lessons:new Map(),
 lesson(txt){let l;for(const row of txt.split('\n')){const k=row[0],v=row.slice(2).trim();if(!v)continue;
  if(k==='#'){if(this.lessons.has(v))throw Error('leçon en double '+v);this.lessons.set(v,l={why:[],from:[],terms:[],x:[],keep:[],fig:null})}
  else if(k==='@')l.fig=v;else({'?':l.why,'=':l.from,'-':l.terms,x:l.x,'!':l.keep})[k].push(v)}},
 gen(s,id,ch,type,name,make){this.add({id,s,ch,type,name,make})}
};
