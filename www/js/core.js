// Registre commun : matières, questions, cartes et générateurs.
window.ATPL={subjects:[],items:new Map(),
 subject(id,fr,en,min,nq,ch,track='atpl'){this.subjects.push({id,fr,en,min,nq,ch,track})},
 add(it){if(this.items.has(it.id))throw Error('id en double '+it.id);this.items.set(it.id,it)},
 qcm(s,rows){rows.forEach(([id,ch,q,o,ex])=>this.add({id,s,ch,type:'qcm',name:q,make:()=>({q,o,ex})}))},
 cards(s,rows){rows.forEach(([id,ch,q,a,ex])=>this.add({id,s,ch,type:'card',name:q,make:()=>({q,a,ex})}))},
 // type : 'img' (exercice imagé) ou 'calc' (réponse chiffrée). make() rend une nouvelle variante à chaque appel.
 gen(s,id,ch,type,name,make){this.add({id,s,ch,type,name,make})}
};
