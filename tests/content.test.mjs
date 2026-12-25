import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../www/index.html',import.meta.url),'utf8');
const files=[...html.matchAll(/src="(js\/[^"]+)"/g)].map(m=>m[1]).filter(f=>!/app|pwa/.test(f));
const ctx=vm.createContext({console});ctx.window=ctx;
for(const f of files)vm.runInContext(readFileSync(new URL('../www/'+f,import.meta.url),'utf8'),ctx,{filename:f});
const {ATPL}=ctx,items=[...ATPL.items.values()];

test('chaque exercice appartient à une matière et un chapitre connus',()=>{
 for(const it of items){const s=ATPL.subjects.find(s=>s.id===it.s);assert.ok(s,it.id);assert.ok(s.ch[it.ch],`${it.id} chapitre ${it.ch}`)}
});
test('les QCM ont quatre réponses différentes et une explication',()=>{
 for(const it of items.filter(i=>i.type==='qcm')){const q=it.make();assert.equal(new Set(q.o).size,4,it.id);assert.ok(q.ex.length>20,it.id)}
});
test('les exercices générés restent valides sur 500 tirages',()=>{
 for(const it of items.filter(i=>i.type==='img'||i.type==='calc'))for(let i=0;i<500;i++){const q=it.make(),j=JSON.stringify(q);
  assert.ok(!/NaN|undefined|null/.test(j),it.id+' '+j.slice(0,200));assert.ok(q.q&&q.ex,it.id);
  if(q.o)assert.ok(new Set(q.o).size>=3,it.id+' '+q.o);
  else if(q.letters)assert.ok(q.letters.includes(q.ok),it.id);
  else if(q.tap)assert.ok(q.tap.every(Number.isFinite),it.id);
  else{assert.ok(Number.isFinite(q.num)&&q.tol>0&&q.unit,it.id);assert.ok(q.neg||q.num>=0,it.id+' réponse négative sans signe')}}
});
test('pas de fraction écrite avec une barre oblique',()=>{
 // Autorisés : unités, METAR, vent sous la forme direction / force, noms propres comme VOR/DME.
 for(const it of items)for(let i=0;i<20;i++){const q=it.make();for(const t of[q.q,q.ex])assert.ok(!/\d\s*\/\s*\d/.test(t),`${it.id} : ${t}`)}
});
test('chaque exercice a une leçon complète, sans leçon orpheline',()=>{
 for(const it of items){const l=ATPL.lessons.get(it.id);assert.ok(l,it.id+' sans leçon');assert.ok(l.why.length+l.from.length>0&&l.keep.length,it.id+' leçon incomplète');
  if(it.type==='qcm')assert.equal(l.x.length,3,it.id+' : une raison par mauvaise réponse');if(l.fig)assert.ok(ATPL.sch[l.fig],it.id+' schéma inconnu');
  if(it.type==='calc')assert.ok(it.make().ex.includes('\n'),it.id+' calcul sans étapes');
  for(const t of[...l.why,...l.from,...l.terms,...l.x,...l.keep]){assert.ok(!/[\dA-Za-zφθ)]\s*÷|\d\s+\/\s+\d(?!\d* ?kt)/.test(t),it.id+' : '+t);assert.equal(t.split('[[').length,t.split(']]').length,it.id+' : '+t)}}
 for(const id of ATPL.lessons.keys())assert.ok(ATPL.items.has(id),'leçon orpheline '+id);
});
