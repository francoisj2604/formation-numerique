/* Creative Commons : symboles, tableau et atelier « compose ta licence » (repris de l'activité d'origine) */
(function () {
'use strict';
// 2. On récupère les éléments de la page une seule fois.
const $ = id => document.getElementById('cc-' + id);
if (!$('badge')) return;
const commercial=$('commercial'), adapt=$('adapt'), same=$('same'), canvas=$('badge');
const redistribute=$('redistribute'), attribution=$('attribution');
let currentCode='by';
// 3. Dessin vectoriel des pictogrammes sur un canvas : aucun fichier externe.
// La composition principale ajoute un fond opaque derrière ces symboles.
function symbol(ctx,kind,x,y,r){
 ctx.save();ctx.translate(x,y);ctx.strokeStyle='#111';ctx.fillStyle='#111';ctx.lineWidth=8;
 ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();
 ctx.textAlign='center';ctx.textBaseline='middle';
 if(kind==='CC'){ctx.font='900 66px Arial';ctx.fillText('cc',0,-3);}
 if(kind==='BY'){ctx.beginPath();ctx.arc(0,-30,12,0,Math.PI*2);ctx.fill();ctx.fillRect(-17,-10,34,38);ctx.fillRect(-12,20,10,27);ctx.fillRect(2,20,10,27);}
 if(kind==='NC'){ctx.font='bold 84px Arial';ctx.fillText('$',0,2);ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-43,-43);ctx.lineTo(43,43);ctx.stroke();}
 if(kind==='ND'){ctx.fillRect(-30,-18,60,12);ctx.fillRect(-30,8,60,12);}
 if(kind==='SA'){ctx.lineWidth=11;ctx.beginPath();ctx.arc(0,0,32,-Math.PI*.8,Math.PI*.75);ctx.stroke();ctx.beginPath();ctx.moveTo(-38,-30);ctx.lineTo(-42,1);ctx.lineTo(-13,-7);ctx.closePath();ctx.fill();}
 ctx.restore();
}
// Badge opaque inspiré de la référence : gris, bande noire et grand CC.
function drawBadge(parts){
 const ctx=canvas.getContext('2d');
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);
 // Le fond blanc rend tous les pixels opaques, y compris dans les coins.
 ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
 ctx.save();
 ctx.beginPath();ctx.roundRect(7,7,w-14,h-14,18);ctx.clip();
 ctx.fillStyle='#abb1a8';ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#000';ctx.fillRect(0,235,w,h-235);
 // Le grand cercle CC chevauche le bandeau, comme sur le modèle.
 ctx.fillStyle='#abb1a8';ctx.beginPath();ctx.arc(172,168,155,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(172,157,132,0,Math.PI*2);ctx.fill();
 ctx.save();ctx.translate(172,157);ctx.scale(1.95,1.95);
 symbol(ctx,'CC',0,0,65);ctx.restore();
 // Espacement régulier des conditions, quelle que soit la licence.
 const left=360,available=w-left-35;
 parts.forEach((part,i)=>{
  const x=left+available*(i+.5)/parts.length;
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,118,78,0,Math.PI*2);ctx.fill();
  symbol(ctx,part,x,118,78);
  ctx.fillStyle='#fff';ctx.font='bold 65px Arial';ctx.textAlign='center';
  ctx.textBaseline='middle';ctx.fillText(part,x,282);
 });
 ctx.restore();
 ctx.strokeStyle='#000';ctx.lineWidth=9;
 ctx.beginPath();ctx.roundRect(7,7,w-14,h-14,18);ctx.stroke();
 canvas.setAttribute('aria-label','Badge opaque de la licence CC '+parts.join('-')+' 4.0');
}
// Illustrer chaque licence du tableau avec la fonction de dessin commune.
// Une grande résolution garde les pictogrammes nets sur iPad et écran Retina.
function drawTableSymbols(){
 document.querySelectorAll('.cc-icones[data-symbols]').forEach(preview=>{
  const ctx=preview.getContext('2d');
  const parts=['CC',...preview.dataset.symbols.toUpperCase().split('-')];
  ctx.clearRect(0,0,preview.width,preview.height);
  parts.forEach((part,index)=>{
   const x=85+index*190;
   symbol(ctx,part,x,82,61);
   ctx.fillStyle='#111';ctx.font='bold 30px Arial';ctx.textAlign='center';
   ctx.fillText(part,x,192);
  });
 });
}
drawTableSymbols();
// Symboles isolés (introduction et glossaire).
document.querySelectorAll('canvas[data-solo]').forEach(c=>{const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.save();ctx.translate(110,110);ctx.scale(1.45,1.45);symbol(ctx,c.dataset.solo,0,0,66);ctx.restore();});

// 4. Les trois choix variables produisent exactement six combinaisons valides.
function update(){
 // Sortir des six licences CC si une condition fondamentale est refusée.
 const valid=redistribute.checked&&attribution.checked;
 $('download').disabled=!valid;$('copy').disabled=!valid;
 $('licenseLink').hidden=!valid;
 if(!valid){
  document.querySelectorAll('[data-license]').forEach(row=>row.setAttribute('aria-current','false'));
  const noSharing=!redistribute.checked;
  $('licenseName').textContent=noSharing?'Redistribution non autorisée':'Attribution non exigée';
  $('subtitle').textContent='Aucune des six licences CC présentées ne correspond';
  const texts=noSharing?[
   'Toutes les licences Creative Commons présentées autorisent la copie et la redistribution sous conditions. Elles ne conviennent donc pas à ce choix.',
   'Tu peux conserver tes droits et préciser que la redistribution nécessite ton autorisation. Les exceptions légales restent applicables. Voir la partie 05 « Et si je ne veux pas qu’on partage ? ».',
   attribution.checked?'Si tu accordes une autorisation particulière, tu peux demander que ton nom soit cité.':'Ne pas exiger la citation de ton nom ne donne pas, à lui seul, le droit de redistribuer ton document.'
  ]:[
   'Les six licences CC présentées imposent toutes de citer l’auteur ou l’autrice (BY).',
   'Si tu souhaites permettre toute réutilisation sans attribution obligatoire, tu peux envisager CC0 : cet outil permet de renoncer aux droits dans la mesure prévue par la loi.',
   'CC0 permet aussi les usages commerciaux et les adaptations, sans imposer le partage à l’identique. Il ne permet pas de conserver les restrictions NC, ND ou SA.'
  ];
  $('rules').replaceChildren(...texts.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
  $('example').textContent=noSharing?'Exemple : tu peux montrer ton dessin sans autoriser les autres à le republier. Une autorisation particulière peut être demandée.':'Exemple : avec CC0, une personne peut réutiliser et modifier ton dessin, même commercialement, sans devoir te citer. Avant de choisir CC0, renseigne-toi sur ses conséquences.';
  $('choiceNote').textContent='Aucun badge CC n’est proposé pour ces choix. '+(noSharing?'Autorise la redistribution pour revenir aux licences CC.':'Exige l’attribution pour revenir aux six licences CC.');
  $('status').textContent='Copie et export désactivés : aucune licence correspondante.';
  const ctx=canvas.getContext('2d');ctx.fillStyle='#f2f2f2';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#333';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 48px Arial';ctx.fillText('Aucune licence CC correspondante',600,145);
  ctx.font='30px Arial';ctx.fillText('Consulte les explications ci-dessous',600,205);
  return;
 }
 if(!adapt.checked){same.checked=false;same.disabled=true;}else same.disabled=false;
 const parts=['BY'];if(!commercial.checked)parts.push('NC');if(!adapt.checked)parts.push('ND');else if(same.checked)parts.push('SA');
 currentCode=parts.join('-').toLowerCase();
 // Le tableau souligne la licence qui correspond aux choix actuels.
 document.querySelectorAll('[data-license]').forEach(row=>row.setAttribute('aria-current',String(row.dataset.license===currentCode)));
 $('licenseName').textContent='CC '+parts.join('-')+' 4.0';
 $('subtitle').textContent=['Attribution',...(!commercial.checked?['Pas d’utilisation commerciale']:[]),...(!adapt.checked?['Pas de partage des adaptations']:same.checked?['Partage dans les mêmes conditions']:[])].join(' · ');
 const rules=['Les autres peuvent copier et partager ton document.','Ils doivent te citer, fournir un lien vers la licence et indiquer les modifications éventuelles.',commercial.checked?'Les utilisations commerciales sont autorisées.':'Les utilisations commerciales ne sont pas autorisées par cette licence.',adapt.checked?'Les versions modifiées peuvent être partagées.':'Les versions modifiées ne peuvent pas être partagées. En version 4.0, créer une adaptation sans la partager reste possible.'];
 if(adapt.checked&&same.checked)rules.push('Les adaptations partagées doivent utiliser la même licence ou une licence compatible reconnue.');
 $('rules').replaceChildren(...rules.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
 $('example').textContent=!adapt.checked?'Exemple : on peut redistribuer ton dessin original en te citant, mais pas publier un montage qui le modifie.':same.checked?'Exemple : on peut traduire ton exposé et partager la traduction, en te citant et en conservant la même licence.':'Exemple : on peut remixer ta photo et partager le résultat, en te citant et en indiquant les changements.';
 $('choiceNote').textContent=!adapt.checked?'💡 SA est désactivé : sans partage d’adaptations, il n’y a pas de licence d’adaptation à imposer.':'💡 BY est toujours présent. NC, SA et ND dépendent de tes choix.';
 $('licenseLink').href='https://creativecommons.org/licenses/'+currentCode+'/4.0/deed.fr';
 $('status').textContent='';drawBadge(parts);
}
[redistribute,attribution,commercial,adapt,same].forEach(input=>input.addEventListener('change',update));
// 5. Export PNG local : le navigateur crée un fichier sans serveur.
function pngBlob(){return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Export impossible')),'image/png'));}
$('download').addEventListener('click',async()=>{try{const blob=await pngBlob(),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='licence-cc-'+currentCode+'-4.0.png';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);$('status').textContent='Le téléchargement du badge PNG opaque a été lancé.';}catch(error){$('status').textContent='Le PNG n’a pas pu être créé. Réessaie dans un navigateur récent.';}});
// 6. Le presse-papiers dépend du navigateur et de ses permissions.
// La promesse est passée immédiatement à ClipboardItem pour préserver le clic sur Safari.
$('copy').addEventListener('click',async()=>{if(!navigator.clipboard?.write||typeof ClipboardItem==='undefined'){$('status').textContent='La copie d’image n’est pas disponible ici. Utilise « Télécharger le PNG », puis insère ce fichier dans ton document.';return;}const button=$('copy');button.disabled=true;try{await navigator.clipboard.write([new ClipboardItem({'image/png':pngBlob()})]);$('status').textContent='Image copiée ! Colle-la dans ton document.';}catch(error){$('status').textContent='La copie a été refusée par le navigateur. Utilise « Télécharger le PNG » pour enregistrer l’image.';}finally{button.disabled=false;}});
update();
})();
