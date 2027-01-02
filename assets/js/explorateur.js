/* Explorateur d'internet : activité intégrée au site (fichier modifiable : définitions du simulateur, étapes, quiz). */
(function () {
if (!document.querySelector('.xp')) return;

'use strict';
// CONTENUS MODIFIABLES : définitions du simulateur, étapes, quiz.
const $=id=>document.getElementById(id);
const facts={
client:['Client / navigateur','Ton iPad joue le rôle de client. Le navigateur est le logiciel qui demande les ressources web et les affiche.','Safari et Firefox sont des navigateurs. Un moteur de recherche est un service web : ce n’est pas la même chose.'],
router:['Routeur','Un routeur dirige des paquets vers un autre réseau en utilisant leur adresse IP de destination. À la maison, la box réunit souvent plusieurs fonctions, dont le routage et le Wi-Fi.','Le Wi-Fi relie ton appareil au réseau local. Être connecté au Wi-Fi ne garantit pas un accès à Internet.'],
internet:['Internet','Internet est un réseau mondial de réseaux reliés entre eux. Des routeurs transmettent les paquets de réseau en réseau.','Le Web est un service qui utilise Internet. Le courrier électronique en est un autre.'],
dns:['DNS','Le DNS permet de trouver une adresse IP associée à un nom de domaine, par exemple ecole.example. Le navigateur peut alors contacter le serveur.','Le DNS indique où aller. Il ne fournit pas lui-même la page web.'],
server:['Serveur web','Un serveur web reçoit des requêtes et renvoie des ressources : pages HTML, images, fichiers… Il peut servir de nombreux clients.','Client et serveur sont des rôles : l’un demande, l’autre répond.'],
ip:['Adresse IP','Une adresse IP identifie une interface d’un appareil sur un réseau. Elle sert à acheminer les paquets. Ici, le serveur utilise 203.0.113.10.','Un nom de domaine est plus facile à retenir qu’une adresse IP. Une association peut changer.'],
mac:['Adresse MAC','Une adresse MAC est le numéro de la carte réseau d’un appareil (sa puce Wi-Fi ou sa prise réseau), donné par le fabricant. Elle s’écrit avec 6 paires de chiffres et de lettres de A à F, par exemple A4:83:E7:2B:9C:10. Elle sert à reconnaître l’appareil dans le réseau local.','L’adresse IP change selon le réseau, comme l’adresse d’une maison ; l’adresse MAC reste la même, comme ton nom. L’iPad peut utiliser une « adresse Wi-Fi privée », différente pour chaque réseau.'],
packet:['Paquet de données','Les informations voyagent en petites unités appelées paquets. Chaque paquet transporte des données et des informations utiles à son acheminement.','Les points lumineux représentent quelques paquets. Un vrai chargement en échange souvent beaucoup plus.'],
http:['HTTP','HTTP est un protocole : un ensemble de règles d’échange. Le client envoie une requête pour une ressource ; le serveur renvoie une réponse.','Exemple : GET /cours.html demande une page. 200 OK indique que la demande a réussi.'],
https:['HTTPS / TLS','HTTPS protège les échanges HTTP avec TLS : chiffrement, intégrité des données et authentification du serveur grâce à son certificat.','Une connexion protégée ne prouve pas que le contenu du site est vrai.'],
url:['URL / nom de domaine','Une URL est l’adresse d’une ressource web. Dans https://ecole.example/cours.html : https est le protocole, ecole.example est le nom de domaine et /cours.html est le chemin.','Le DNS recherche le nom de domaine, pas l’URL complète.'],
local:['Réseau local','Un réseau local relie des appareils dans un lieu limité, comme une école ou une maison. Il peut utiliser des câbles ou le Wi-Fi.','Les réseaux locaux peuvent être reliés à Internet par un routeur.'],
protocol:['Protocole','Un protocole est un ensemble de règles qui permet à des systèmes de communiquer et de comprendre les messages échangés.','DNS aide à trouver une adresse ; HTTP permet de demander des ressources web.']};
const coords={c:[84,240],r:[238,240],i:[399,240],d:[602,96.6],w:[602,323.4]};
let index=-1,progress=0,running=false,single=false,last=0,finished=false,host='ecole.example',path='/cours.html',mode='https',plan=[];
function makePlan(){const h=mode==='https';return [
{title:'Demander l’adresse',short:'Demander l’adresse',tech:'Requête DNS',body:`Ton iPad connaît le nom du site (${host}), mais pas son adresse IP. Il demande au serveur DNS : « Quelle est l’adresse de ${host} ? »`,comme:'Comme chercher le numéro d’un ami dans les contacts de ton téléphone.',tip:'Le nom est facile à retenir pour nous ; les machines ont besoin d’une adresse IP.',route:'crid',color:'#77b7ff',content:`Quelle est l’adresse de ${host} ?`,desc:'La question envoyée au DNS (non chiffrée dans ce modèle) :'},
{title:'Recevoir l’adresse',short:'Recevoir l’adresse',tech:'Réponse DNS',body:`Le DNS répond : « ${host}, c’est 203.0.113.10 ». Ton iPad sait maintenant où envoyer sa demande.`,comme:'Comme recevoir l’adresse postale du magasin.',tip:'Le DNS donne seulement une adresse, pas la page.',route:'dirc',color:'#77b7ff',content:`${host} = 203.0.113.10`,desc:'La réponse du DNS :'},
{title:h?'Protéger la connexion':'Ouvrir la connexion',short:h?'Protéger la connexion':'Ouvrir la connexion',tech:h?'Connexion + TLS':'Connexion',body:h?'Ton iPad et le serveur se disent bonjour. Ton iPad vérifie la « carte d’identité » du site (son certificat), puis ils choisissent ensemble un code secret pour cacher leurs messages.':'Ton iPad et le serveur se disent bonjour et ouvrent la connexion. En HTTP, il n’y a pas de code secret : les messages voyagent en clair.',comme:h?'Comme glisser ta lettre dans une enveloppe fermée.':'Comme envoyer une carte postale : tout le monde peut la lire en chemin.',tip:h?'C’est le cadenas qui apparaît à côté de l’adresse dans Safari.':'Attention : quelqu’un qui espionne le réseau pourrait lire tes messages.',route:'criwirc',color:'#f56acb',content:h?'Certificat vérifié · code secret choisi':'Connexion ouverte · pas de code secret',desc:'Plusieurs petits allers-retours, regroupés ici :'},
{title:'Demander la page',short:'Demander la page',tech:'Requête web',body:`Ton iPad demande la page ${path} au serveur web. ${h?'Le message est chiffré : personne ne peut le lire en chemin.':'Le message n’est pas chiffré : quelqu’un sur le réseau pourrait le lire.'}`,comme:'Comme envoyer ta commande au magasin.',tip:'Cette fois, la demande va au serveur web, pas au DNS.',route:'criw',color:'#ffd080',content:h?'8F A2 7C 19 E4… (illisible)':`GET ${path} · ${host}`,desc:h?'Ce qu’un espion verrait passer :':'Ce qu’un espion pourrait lire :'},
{title:'Recevoir la page',short:'Recevoir la page',tech:'Réponse web',body:`Le serveur répond « 200 OK » (« c’est bon ! ») et envoie la page, découpée en petits paquets. ${h?'Ils sont chiffrés pendant le voyage.':'Ils ne sont pas chiffrés.'}`,comme:'Comme recevoir ta commande en plusieurs cartons.',tip:'Si la page n’existe pas, le serveur répond « 404 » : introuvable.',route:'wirc',color:'#c0a0ff',content:h?'C4 91 B0 5D 2A… (illisible)':'200 OK · <h1>Bienvenue !</h1>',desc:h?'Ce qu’un espion verrait passer :':'Ce qu’un espion pourrait lire :'},
{title:'Afficher la page',short:'Afficher la page',tech:'Affichage',body:'Ton iPad remet les paquets dans l’ordre et Safari dessine la page à l’écran. Voyage terminé !',comme:'Comme ouvrir les cartons et ranger ce qu’il y a dedans.',tip:h?'Recommence en HTTP pour voir la différence, puis fais le quiz.':'Compare avec HTTPS dans l’onglet 03, puis fais le quiz.',route:'c',color:'#f56acb',content:'Page affichée à l’écran',desc:'Le voyage est terminé :'}
];}
function info(key){missionNode(key);$('info-comme').hidden=true;const f=facts[key];$('info-tag').textContent='Équipement / vocabulaire';$('info-title').textContent=f[0];$('info-body').textContent=f[1];$('info-tip').textContent=f[2];document.querySelectorAll('.node').forEach(n=>n.classList.toggle('selected',n.dataset.info===key));}
function drawSteps(){ $('steps').replaceChildren();plan.forEach((s,n)=>{const b=document.createElement('button');b.className='step'+(n===index?' active':'')+(n<index||finished?' done':'');b.setAttribute('aria-label',`Étape ${n+1} : ${s.title}`);if(n===index)b.setAttribute('aria-current','step');b.innerHTML=`<span>${n+1}</span><div><strong>${s.short}</strong><small>${s.tech}</small></div>`;b.onclick=()=>{if(!validate())return;running=false;single=false;finished=false;index=n;progress=1;setInfo();render();};$('steps').append(b);});}
function validate(){let raw=$('domain').value.trim();try{if(!raw||/\s/.test(raw))throw Error();let u=new URL(/^[a-z]+:\/\//i.test(raw)?raw:`${mode}://${raw}`);if(!['http:','https:'].includes(u.protocol)||!u.hostname.includes('.')||u.username||u.password)throw Error();host=u.hostname;path=u.pathname==='/'?'/cours.html':u.pathname+u.search;plan=makePlan();$('error').textContent='';return true;}catch{$('error').textContent='Saisis un nom de domaine, par exemple ecole.example, ou une URL HTTP/HTTPS.';return false;}}
function setInfo(){const s=plan[index];$('info-tag').textContent=`Étape ${index+1} / ${plan.length}`;$('info-title').textContent=s.title;$('info-body').textContent=s.body;$('info-tip').textContent=s.tip;$('info-comme').textContent=s.comme;$('info-comme').hidden=false;$('packet-desc').textContent=s.desc;$('packet-content').textContent=s.content;document.querySelectorAll('.node').forEach(n=>n.classList.remove('selected'));drawSteps();}
// Un paquet suit chaque segment ; son mouvement reste lié à lecture/pause/vitesse.
const routeNames={c:'Ton iPad',r:'Routeur',i:'Internet',d:'Serveur DNS',w:'Serveur web'};
const nodeKeys={c:'client',r:'router',i:'internet',d:'dns',w:'server'};
const wireKeys={cr:'local-wire',rc:'local-wire',ri:'internet-wire',ir:'internet-wire',id:'dns-wire',di:'dns-wire',iw:'web-wire',wi:'web-wire'};
let laneCacheKey='',laneCache={};
// Protection visuelle fondée sur l’encombrement réel, y compris les SVG et les légendes.
let clearanceKey='';
function protectEquipment(){
 const scene=$('network-scene'),bounds=scene.getBoundingClientRect();
 if(!bounds.width||!bounds.height)return;
 const sx=700/bounds.width,sy=420/bounds.height;
 const padX=10*700/(scene.clientWidth||700),padY=10*420/(scene.clientHeight||420);
 const boxes=Object.values(nodeKeys).map(name=>{
  const node=document.querySelector('[data-info="'+name+'"]');
  const rects=[node,...node.querySelectorAll('svg,strong,small')].map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height);
  const left=Math.min(...rects.map(r=>r.left)),right=Math.max(...rects.map(r=>r.right));
  const top=Math.min(...rects.map(r=>r.top)),bottom=Math.max(...rects.map(r=>r.bottom));
  return {x:(left-bounds.left)*sx-padX,y:(top-bounds.top)*sy-padY,width:(right-left)*sx+2*padX,height:(bottom-top)*sy+2*padY};
 });
 const key=JSON.stringify(boxes.map(b=>Object.values(b).map(v=>Math.round(v*10)/10)));
 if(key===clearanceKey)return;clearanceKey=key;
 $('equipment-cutouts').replaceChildren();
 boxes.forEach(box=>svgPart('rect',{...box,fill:'black'},$('equipment-cutouts')));
}
function networkLanes(){
 const scene=$('network-scene'),width=scene.clientWidth||700,height=scene.clientHeight||420;
 const sizes=Object.entries(nodeKeys).map(([key,name])=>{const node=document.querySelector('[data-info="'+name+'"]');return [key,node.offsetWidth,node.offsetHeight];});
 const cacheKey=[width,height,...sizes.flat()].join(':');
 if(cacheKey===laneCacheKey)return laneCache;
 laneCacheKey=cacheKey;laneCache={};
 const boxes={};sizes.forEach(([key,w,h])=>boxes[key]={x:w/width*350+12,y:h/height*210+12});
 for(const pair of ['cr','rc','ri','ir','id','di','iw','wi']){
  const a=coords[pair[0]],b=coords[pair[1]],dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy),ux=dx/length,uy=dy/length;
  // Le décalage à droite du sens de marche crée deux voies parallèles distinctes.
  const ox=-uy*10,oy=ux*10;
  function exitDistance(box,vx,vy){
   const tx=Math.abs(vx)<.00001?Infinity:((vx>0?box.x:-box.x)-ox)/vx;
   const ty=Math.abs(vy)<.00001?Infinity:((vy>0?box.y:-box.y)-oy)/vy;
   return Math.min(tx,ty);
  }
  const cutA=exitDistance(boxes[pair[0]],ux,uy),cutB=exitDistance(boxes[pair[1]],-ux,-uy);
  const start=[a[0]+ox+ux*cutA,a[1]+oy+uy*cutA],end=[b[0]+ox-ux*cutB,b[1]+oy-uy*cutB];
  laneCache[pair]={start,end,ux,uy,length:Math.max(0,length-cutA-cutB)};
 }
 return laneCache;
}
function routePosition(route,t){
 const lanes=networkLanes();const parts=[...route].slice(1).map((_,n)=>lanes[route.slice(n,n+2)]);
 let distance=Math.max(0,Math.min(1,t))*parts.reduce((sum,lane)=>sum+lane.length,0),segment=0;
 while(segment<parts.length-1&&distance>parts[segment].length)distance-=parts[segment++].length;
 const lane=parts[segment],f=lane.length?distance/lane.length:0;
 return {x:lane.start[0]+(lane.end[0]-lane.start[0])*f,y:lane.start[1]+(lane.end[1]-lane.start[1])*f,segment,from:lane.start,to:lane.end};
}
function drawNetworkLanes(s,activePair){
 const lanes=networkLanes();
 Object.entries(lanes).forEach(([pair,lane])=>{
  if(lane.length<1)return;
  const active=pair===activePair,color=active?s.color:'#7797b5';
  svgPart('path',{d:`M ${lane.start[0]} ${lane.start[1]} L ${lane.end[0]} ${lane.end[1]}`,stroke:color,'stroke-width':active?3:1.7,'stroke-dasharray':'4 6',fill:'none',opacity:active?1:.65},$('journey-arrows'));
  const [x,y]=lane.end,{ux,uy}=lane;
  svgPart('path',{d:`M ${x} ${y} L ${x-ux*8-uy*4} ${y-uy*8+ux*4} L ${x-ux*8+uy*4} ${y-uy*8-ux*4} Z`,fill:color,opacity:active?1:.75},$('journey-arrows'));
 });
}
function svgPart(tag,attributes,parent){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attributes).forEach(([k,v])=>e.setAttribute(k,String(v)));parent.append(e);return e;}
// Caméra : le schéma entier se déplace, sans décaler les paquets des liaisons.
const reducedCameraMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let cameraEnabled=!reducedCameraMotion.matches;
let cameraCurrent={x:0,y:0,zoom:1},cameraTarget={x:0,y:0,zoom:1},cameraLast=0;
function cameraDestination(s){
 if(!cameraEnabled||!s||finished||s.route.length<2)return {x:0,y:0,zoom:1};
 const pos=routePosition(s.route,progress);
 const zoom=1,limit=(zoom-1)*50;
 const clamp=v=>Math.max(-limit,Math.min(limit,v));
 return {x:clamp((.5-pos.x/700)*zoom*100),y:clamp((.5-pos.y/420)*zoom*100),zoom};
}
function paintCamera(){
 $('network-scene').style.transform=`translate(${cameraCurrent.x}%,${cameraCurrent.y}%) scale(${cameraCurrent.zoom})`;
}
function setCameraTarget(s){cameraTarget=cameraDestination(s);if(!cameraEnabled||index<0){cameraCurrent={x:0,y:0,zoom:1};paintCamera();}}
function cameraFrame(time){
 const dt=Math.min(64,time-cameraLast||16);cameraLast=time;
 // La pause fige aussi la caméra. À la fin, retour progressif à la vue d’ensemble.
 if(cameraEnabled&&(running||finished)){
  const ease=1-Math.exp(-dt/260);
  for(const key of ['x','y','zoom'])cameraCurrent[key]+=(cameraTarget[key]-cameraCurrent[key])*ease;
  paintCamera();
 }
 requestAnimationFrame(cameraFrame);
}
reducedCameraMotion.addEventListener('change',e=>{cameraEnabled=!e.matches;setCameraTarget(plan[index]);});
requestAnimationFrame(cameraFrame);
// La boîte reste montée et visible, même à l’arrivée et pendant l’attente du clic.
function updatePacketLabel(s){
 const bubble=$('packet-label');
 const labels=[['Question au DNS',host+' ?'],['Réponse du DNS','203.0.113.10'],[mode==='https'?'Connexion protégée':'Connexion','Bonjour !'],['Demande de la page',mode==='https'?'Chiffrée 🔒':'Lisible : GET '+path],['Envoi de la page',mode==='https'?'Chiffrée 🔒':'Lisible : 200 OK'],['Affichage',finished?'Page affichée':'Safari prépare la page']];
 const label=s?labels[index]:['Le paquet','attend le départ'];
 bubble.hidden=false;bubble.style.setProperty('--label-color',s?s.color:'#f56acb');
 const width=$('packet-rail').clientWidth||300;
 const point=s?(s.route.length>1?routePosition(s.route,progress):{x:coords.c[0]}):{x:350};
 const half=Math.min((bubble.offsetWidth||176)/2,width/2-6),x=point.x/700*width;
 bubble.style.left=Math.max(half+6,Math.min(width-half-6,x))+'px';
 const mark=$('packet-mark');if(mark){mark.hidden=!s;mark.style.left=x+'px';mark.style.setProperty('--label-color',s?s.color:'#f56acb');}
 bubble.style.top='4px';
 if($('packet-label-title').textContent!==label[0])$('packet-label-title').textContent=label[0];
 if($('packet-label-detail').textContent!==label[1])$('packet-label-detail').textContent=label[1];
}
// Allume l'équipement que le paquet traverse (ou celui où il vient d'arriver).
function lightNodes(s){
 const sc=$('network-scene'),W=sc.clientWidth||700,H=sc.clientHeight||420;
 let key=null;
 if(s.route.length<2||progress>=1)key=s.route.at(-1);
 else{const p=routePosition(s.route,progress);let best=1e9;
  for(const k of new Set(s.route)){const c=coords[k],d=Math.hypot((p.x-c[0])/700*W,(p.y-c[1])/420*H);if(d<best){best=d;key=k;}}
}
 if(!key)return;
 const el=document.querySelector('[data-info="'+nodeKeys[key]+'"]');el.classList.add('lit');el.style.setProperty('--packet-color',s.color);
}
function renderJourney(s){
 setCameraTarget(s);
 protectEquipment();
 document.querySelectorAll('.wire').forEach(el=>{el.classList.remove('hot');el.style.removeProperty('--packet-color');});
 document.querySelectorAll('.node').forEach(el=>{el.classList.remove('receiving','lit');el.style.removeProperty('--packet-color');});
 if(s)lightNodes(s);
 $('packets').replaceChildren();$('active-trail').replaceChildren();$('journey-arrows').replaceChildren();
 drawNetworkLanes(s,null);
 updatePacketLabel(s);
 if(!s){$('route-caption').textContent=$('playback-mode').value==='continuous'?'Clique sur « Tout lire » pour lancer le voyage complet.':'Clique sur « Réaliser une étape » pour suivre un paquet.';return;}
 if(s.route.length<2){$('route-caption').textContent='Ton iPad · le navigateur affiche la page.';return;}
 const lead=routePosition(s.route,progress);
 const from=s.route[lead.segment],to=s.route[lead.segment+1];
 const kind=index<2?'DNS':index===2?(mode==='https'?'TLS':'Connexion'):index===3?(mode==='https'?'HTTPS · requête':'HTTP · requête'):(mode==='https'?'HTTPS · réponse':'HTTP · réponse');
 const caption=progress>=1?kind+' · arrivé à '+routeNames[s.route.at(-1)]:kind+' · '+routeNames[from]+' → '+routeNames[to];
 if($('route-caption').textContent!==caption)$('route-caption').textContent=caption;
 if(progress>=1)return;
 $('journey-arrows').replaceChildren();drawNetworkLanes(s,from+to);
 document.querySelector('[data-info="'+nodeKeys[to]+'"]').classList.add('receiving');
 // Point principal, halo et petite traînée : toutes les positions suivent la progression.
 for(let n=3;n>=0;n--){
  const t=progress-n*.012;if(t<0)continue;
  const pos=routePosition(s.route,t);
  const g=svgPart('g',{transform:`translate(${pos.x} ${pos.y})`},$('packets'));
  if(n===0){
   svgPart('circle',{r:10+Math.sin(progress*40),fill:s.color,opacity:.15},g);
   svgPart('circle',{r:6,fill:s.color,stroke:'#fff','stroke-width':2.5},g);
  }else svgPart('circle',{r:5-n*.6,fill:s.color,opacity:.45-n*.08},g);
 }

}

function render(){const s=plan[index];const continuous=$('playback-mode').value==='continuous';$('play').textContent=running?'Ⅱ Pause':continuous?(finished?'↻ Rejouer tout':index<0?'▶ Tout lire':'▶ Reprendre'):'▶ Reprendre';$('play').disabled=!continuous&&(index<0||progress>=1||finished);$('play').hidden=!continuous&&!running&&!(index>=0&&progress<1&&!finished);$('next').hidden=continuous;$('next').disabled=running||finished||(index>=0&&progress<1);$('next').textContent=finished?'✓ Voyage terminé':running?'Le paquet voyage…':index<0?'Commencer le voyage →':progress<1?'En pause':'Étape suivante ('+(index+2)+'/'+plan.length+') →';$('domain').disabled=running;$('protocol').disabled=running;let amount=index<0?0:Math.min(100,(index+progress)/plan.length*100);$('bar').style.width=amount+'%';document.querySelector('[role=progressbar]').setAttribute('aria-valuenow',Math.round(amount));$('status').textContent=index<0?(continuous?'Prêt · touche « Tout lire ».':'Prêt · touche « Commencer le voyage ».'):finished?'Voyage terminé ! Recommence avec l’autre connexion ou passe au quiz.':`Étape ${index+1} sur ${plan.length} · ${s.short}${running?'':progress>=1?' · terminée':' · en pause'}`;$('page').hidden=!(index===plan.length-1&&progress===1);renderJourney(s);
const completed=index<0?0:index+(progress===1?1:0);$('counter').textContent=`${completed} / ${plan.length} étapes parcourues`;$('log').replaceChildren();if(!completed){const li=document.createElement('li');li.className='empty';li.textContent='Les étapes s’inscriront ici au fil du voyage.';$('log').append(li);}for(let n=0;n<completed;n++){const li=document.createElement('li');const num=document.createElement('span');num.className='num';num.textContent=String(n+1).padStart(2,'0');const text=document.createElement('span');text.textContent=plan[n].short+' : '+plan[n].content;li.append(num,text);$('log').append(li);}}
function reset(){running=false;single=false;finished=false;index=-1;progress=0;mode=$('protocol').value;plan=makePlan();$('info-tag').textContent='Le défi';$('info-title').textContent='Un clic, tout un voyage';$('info-body').textContent='Quand tu ouvres un site, ton iPad envoie des messages qui traversent plusieurs appareils. Suis-les étape par étape !';$('info-comme').hidden=true;$('info-tip').textContent='Pour commencer, touche « Commencer le voyage ».';$('packet-desc').textContent='Ce que transporte le paquet apparaîtra ici.';$('packet-content').textContent='…';document.querySelectorAll('.node').forEach(n=>n.classList.remove('selected'));drawSteps();render();}
function advance(){index++;progress=0;setInfo();}
function start(one){if(!validate())return;if(finished)reset();if(index<0||progress>=1){if(index>=plan.length-1){finished=true;render();return;}advance();}single=one;running=true;last=performance.now();render();}
function tick(now){if(running){const dt=Math.min(now-last,100);progress=Math.min(1,progress+dt*Number($('speed').value)/(index===2?6000:4200));if(progress>=1){if(index===plan.length-1){running=false;finished=true;drawSteps();missionDone(mode);}else if($('playback-mode').value==='continuous'){advance();}else{running=false;drawSteps();}}render();}last=now;requestAnimationFrame(tick);}
$('play').onclick=()=>{const continuous=$('playback-mode').value==='continuous';if(!continuous&&(index<0||progress>=1||finished))return;if(running){running=false;render();}else start(!continuous);};$('playback-mode').onchange=()=>{running=false;single=$('playback-mode').value==='step';render();};$('next').onclick=()=>{if(running||finished||(index>=0&&progress<1))return;start(true);};$('reset').onclick=()=>{validate();reset();};$('protocol').onchange=reset;$('domain').onchange=()=>{reset();validate();};document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>info(b.dataset.info));
function view(id){if(id==='device')refreshDevice();if(id!=='lab'){running=false;render();}document.querySelectorAll('[data-view]').forEach(b=>{const p=$(b.dataset.view);if(p)p.hidden=b.dataset.view!==id;});document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===id)));}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));document.querySelectorAll('button[data-mode]').forEach(b=>b.onclick=()=>{$('protocol').value=b.dataset.mode;reset();view('lab');});
// Un lien vers un onglet (…#loin) l'ouvre directement.
if([...document.querySelectorAll('[data-view]')].some(b=>'#'+b.dataset.view===location.hash)){const id=location.hash.slice(1);view(id);addEventListener('load',()=>setTimeout(()=>scrollTo({top:document.querySelector('.xp-tabs').getBoundingClientRect().top+scrollY-90,behavior:'instant'}),120));}
const questions=[
['Quel est le rôle du DNS ?',['Afficher la page à l’écran','Trouver l’adresse IP associée au nom de domaine','Chiffrer toutes les pages web'],1,'Le DNS associe un nom de domaine à une adresse IP. C’est ensuite le serveur web qui fournit la ressource.'],
['Dans notre voyage, qui joue le rôle de client ?',['Le navigateur de ton iPad','Le serveur DNS','Le routeur'],0,'Le navigateur demande une ressource : il joue le rôle de client. Le serveur web répond.'],
['À quoi sert un routeur ?',['Créer les images du site','Remplacer le navigateur','Diriger les paquets entre des réseaux'],2,'Le routeur utilise les adresses IP pour acheminer les paquets vers d’autres réseaux.'],
['Que fait HTTP ?',['Il impose des règles pour les requêtes et réponses web','Il transforme toujours un nom en adresse IP','Il garantit qu’un site est honnête'],0,'HTTP organise l’échange : le client demande une ressource et le serveur répond.'],
['Qu’ajoute HTTPS à HTTP ?',['Un Internet toujours plus rapide','Une protection des échanges grâce à TLS','La garantie que toute information est vraie'],1,'TLS chiffre le contenu, protège son intégrité et permet d’authentifier le serveur.'],
['Un site utilise HTTPS. Que peux-tu en conclure ?',['Il ne peut pas être frauduleux','Tout son contenu est fiable','La connexion est protégée, mais il faut rester critique'],2,'HTTPS protège la connexion. Un site trompeur peut lui aussi utiliser HTTPS. Vérifie le domaine et les informations.'],
['Quel ordre correspond à notre simulation ?',['Requête web → DNS → adresse IP','DNS → adresse IP → connexion → requête web → réponse','Réponse web → routeur → DNS'],1,'Dans ce modèle sans cache, le navigateur trouve d’abord l’adresse, établit la connexion, puis échange avec le serveur web.'],
['Quelle phrase est correcte ?',['Internet est un réseau de réseaux ; le Web l’utilise','Le Wi-Fi et Internet désignent toujours la même chose','Le DNS transporte toutes les pages web'],0,'Le Wi-Fi relie un appareil à un réseau local. Internet relie des réseaux. Le Web est un service qui utilise Internet.'],
['À quoi sert une adresse IP ?',['À trouver un appareil sur un réseau','À garantir qu’un site est fiable','À remplacer le contenu d’une page web'],0,'Une adresse IP permet de repérer une interface sur un réseau et de diriger les paquets vers leur destination. Le DNS peut associer un nom de domaine à cette adresse.'],
['Comment les données d’une page web voyagent-elles sur le réseau ?',['Dans un seul bloc qui ne peut jamais être découpé','Sous forme de paquets acheminés à travers les réseaux','Uniquement à travers le serveur DNS'],1,'Les données sont transportées en paquets. Des routeurs les acheminent entre les réseaux ; à la réception, leur contenu peut être réassemblé pour être utilisé par le navigateur.']];
/* Entraînements (jeux.js) : après la simulation et après la comparaison. Le badge se gagne dans l'onglet Évaluation. */
[['xp-voyage','Le voyage d’une page web',[0,1,2,6,7,8,9]],['xp-https','HTTP ou HTTPS ?',[3,4,5]]].forEach(([id,titre,l])=>{const z=$(id);if(z)Formats.simple(z,'fn-ex-'+id,{id,titre,items:l.map(i=>{const [t,o,c,e]=questions[i];return {t,o,c,e};})});});
// « Mon appareil » : lu sur place, rien n'est envoyé. L'adresse IP publique n'est demandée (ipify) qu'au clic.
function refreshDevice(){
 const u=navigator.userAgent,tactile=navigator.maxTouchPoints>1;
 $('ma-app').textContent=/iPhone/.test(u)?'iPhone':/iPad/.test(u)||(/Macintosh/.test(u)&&tactile)?'iPad':/Android/.test(u)?'Appareil Android':/Macintosh/.test(u)?'Mac':/Windows/.test(u)?'PC Windows':/CrOS/.test(u)?'Chromebook':'Ordinateur';
 $('ma-nav').textContent=/Edg/.test(u)?'Edge':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'Navigateur web';
 let l=navigator.language||'';try{l=new Intl.DisplayNames(['fr'],{type:'language'}).of(l)||l;}catch(e){}
 $('ma-lang').textContent=l?l[0].toUpperCase()+l.slice(1):'Non donnée';
 $('ma-ecran').textContent=screen.width+' × '+screen.height+' points';
}
document.querySelectorAll('[data-ma]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-ma]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 document.querySelectorAll('[data-ma-t]').forEach(x=>x.hidden=x.dataset.maT!==b.dataset.ma);
});
$('ip-hide').onclick=()=>{$('public-ip').textContent='Cachée pour l’instant';$('ip-status').textContent='';$('ip-hide').hidden=true;$('ip-check').hidden=false;};
$('ip-check').onclick=async()=>{
 const bouton=$('ip-check'),arret=new AbortController(),delai=setTimeout(()=>arret.abort(),10000);
 bouton.disabled=true;$('public-ip').textContent='Recherche…';$('ip-status').textContent='';
 try{
  const r=await fetch('https://api.ipify.org?format=json',{signal:arret.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
  if(!r.ok)throw new Error('service');
  const {ip}=await r.json();
  if(typeof ip!=='string'||!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)||ip.split('.').some(n=>Number(n)>255))throw new Error('réponse');
  $('public-ip').textContent=ip;$('ip-status').textContent='Compare avec ton voisin : à l’école, vous avez peut-être la même !';
  bouton.hidden=true;$('ip-hide').hidden=false;
 }catch(e){$('public-ip').textContent='Pas trouvée';$('ip-status').textContent='Le service ne répond pas. Vérifie ta connexion, puis réessaie.';}
 finally{clearTimeout(delai);bouton.disabled=false;}
};
// Mission de l’onglet Explorer (progression mémorisée)
const MKEY='fn-xp-mission';let mstate={https:false,http:false,nodes:[]};
try{mstate=Object.assign(mstate,JSON.parse(localStorage.getItem(MKEY))||{});}catch(e){}
function missionSave(){try{localStorage.setItem(MKEY,JSON.stringify(mstate));}catch(e){}missionDraw();}
function missionDraw(){
 const ok={https:mstate.https,http:mstate.http,nodes:mstate.nodes.length>=3};
 document.querySelectorAll('#xp-mission [data-m]').forEach(li=>li.classList.toggle('fait',!!ok[li.dataset.m]));
 $('xp-m-n').textContent='('+Math.min(3,mstate.nodes.length)+'/3)';
 $('xp-mission-q').hidden=!(ok.https&&ok.http&&ok.nodes);
}
function missionNode(k){if(!mstate.nodes.includes(k)){mstate.nodes.push(k);missionSave();}}
function missionDone(m){if(!mstate[m]){mstate[m]=true;missionSave();}}
$('xp-m-voir').onclick=()=>{$('xp-m-rep').hidden=false;$('xp-m-voir').hidden=true;};
$('xp-m-reset').onclick=()=>{mstate={https:false,http:false,nodes:[]};$('xp-m-rep').hidden=true;$('xp-m-voir').hidden=false;missionSave();};
missionDraw();
reset();requestAnimationFrame(tick);
// Onglet « Les bases » : bouton vers le simulateur et quiz « Qui suis-je ? » (réponses mémorisées)
document.querySelectorAll('#bases [data-go]').forEach(b=>b.onclick=()=>{view(b.dataset.go);document.querySelector('.xp-tabs').scrollIntoView({behavior:'smooth',block:'start'});});
(function(){
 const CHOIX=['Client','Routeur','Serveur','DNS','Adresse IP','Adresse MAC'];
 const Q=[
  ['Je suis ton iPad quand il demande une page web.','Client','Le client est l’appareil qui fait la demande.'],
  ['Je trie les paquets et je choisis par où les envoyer, comme un bureau de poste.','Routeur','Le routeur relie les réseaux et oriente les paquets.'],
  ['Je suis un ordinateur allumé jour et nuit qui garde le site de l’école.','Serveur','Le serveur stocke les sites et répond aux demandes.'],
  ['Je transforme « ecole.be » en nombres que les machines comprennent.','DNS','Le DNS est l’annuaire d’Internet : nom → adresse IP.'],
  ['Je change quand tu passes du Wi-Fi de la maison à celui de l’école.','Adresse IP','L’adresse IP dépend du réseau où tu te trouves.'],
  ['Le fabricant m’a donnée à la puce Wi-Fi de ton iPad.','Adresse MAC','L’adresse MAC identifie la puce réseau de l’appareil.'],
  ['Je ressemble à 192.168.1.23.','Adresse IP','4 nombres séparés par des points : c’est une adresse IP.'],
  ['Je ressemble à A4:83:E7:2B:9C:10.','Adresse MAC','6 paires séparées par deux-points : c’est une adresse MAC.'],
  ['Les routeurs me lisent pour envoyer ton message dans une autre ville.','Adresse IP','L’adresse IP indique où trouver l’appareil : elle sert à choisir le chemin.'],
  ['Je suis comme une carte d’identité : je dis qui est l’appareil, pas où il est.','Adresse MAC','L’adresse MAC reste liée à l’appareil. Pour savoir où il est, il faut l’adresse IP.']];
 /* Relier (jeux.js) ; la réponse reste gardée en toutes lettres sous fn-xp-bases */
 const KEY='fn-xp-bases',liste=$('xb-q');if(!liste)return;
 const zone=document.createElement('div');zone.id='xb-q';liste.replaceWith(zone);$('xb-reset').remove();$('xb-score').remove();
 let rep={};try{rep=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
 const garder=()=>{try{localStorage.setItem(KEY,JSON.stringify(rep));}catch(e){}};
 Formats.jouer(zone,{id:'explo-ipmac',f:'relier',cats:CHOIX,passeport:true,items:Q.map(([t,b,e])=>({t,c:CHOIX.indexOf(b),e})),
  rep:()=>Object.fromEntries(Object.entries(rep).map(([i,x])=>[i,CHOIX.indexOf(x)])),
  choisir(i,j){rep[i]=CHOIX[j]||'';garder();},
  noter(i,j){const [t,b,e]=Q[i];window.Revoir&&Revoir.noter(zone,'explo-ipmac',i,{x:'Qui suis-je ? Adresse IP ou MAC',t,o:CHOIX,c:CHOIX.indexOf(b),e},j);},
  fin(b,n){window.JediQuiz&&JediQuiz.fin('explo-ipmac',b,n);},
  refaire(){window.JediQuiz&&JediQuiz.raz('explo-ipmac');Melange.neuf('explo-ipmac');rep={};try{localStorage.removeItem(KEY);}catch(e){}}});
})();

})();

// Change de lieu : l'adresse IP change, l'adresse MAC reste
document.querySelectorAll('[data-xb-lieux]').forEach(z=>{
 const bs=[...z.querySelectorAll('.xb-lieux button')],ip=z.querySelector('[data-xb-ip]'),e=z.querySelector('[data-xb-e]'),m=z.querySelector('[data-xb-m]'),t=z.querySelector('[data-xb-bilan]');
 bs.forEach(b=>b.addEventListener('click',()=>{
  if(b.getAttribute('aria-pressed')==='true')return;
  bs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  ip.textContent=b.dataset.ip;ip.classList.remove('neuf');void ip.offsetWidth;ip.classList.add('neuf');
  e.textContent='a changé';e.className='chg';m.textContent='identique';m.className='idem';
  t.innerHTML='<strong>'+b.textContent+'</strong>, le réseau te donne une <strong>nouvelle adresse IP</strong>. Ton ordinateur, lui, est toujours le même : son <strong>adresse MAC</strong> n’a pas bougé.';
 }));
});
