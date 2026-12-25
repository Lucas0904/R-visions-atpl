// Met à jour la liste des fichiers et la version du service worker. Avec --check, vérifie seulement.
import {readFileSync,writeFileSync,readdirSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join,relative,sep} from 'node:path';
const root=new URL('../www/',import.meta.url).pathname,sw=join(root,'sw.js');
const walk=d=>readdirSync(d).flatMap(f=>{const p=join(d,f);return statSync(p).isDirectory()?walk(p):[relative(root,p).split(sep).join('/')]});
const files=walk(root).filter(f=>f!=='sw.js'&&!f.endsWith('.txt')&&!f.startsWith('.')).sort(),h=createHash('sha256');
for(const f of files)h.update(f).update(readFileSync(join(root,f)));
const old=readFileSync(sw,'utf8'),line=`const VERSION='${h.digest('hex').slice(0,12)}',FILES=${JSON.stringify(['./',...files.filter(f=>f!=='index.html')])};`,now=old.replace(/^const VERSION=.*$/m,()=>line);
if(process.argv.includes('--check')){if(now!==old){console.error('sw.js n\'est pas à jour : lance « npm run sw ».');process.exit(1)}console.log('sw.js à jour')}
else{writeFileSync(sw,now);console.log(line.slice(0,30)+'…')}
