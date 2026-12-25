// Installation, mode hors ligne et mises à jour. Sans effet quand l'appli est ouverte dans Claude.
window.PWA={repo:'Lucas0904/R-visions-atpl',standalone:!window.claude};
if(PWA.standalone&&'serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){
 navigator.storage?.persist?.().catch(()=>{});
 const bar=document.getElementById('maj');let asked=false;
 navigator.serviceWorker.register('sw.js').then(r=>{
  const offer=w=>{if(!navigator.serviceWorker.controller)return;bar.hidden=false;bar.querySelector('button').onclick=()=>{asked=true;w.postMessage('activer')}};
  if(r.waiting)offer(r.waiting);
  r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(w.state==='installed')offer(w)})});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});
 }).catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(asked)location.reload()});
}
