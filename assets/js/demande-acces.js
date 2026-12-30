/* Demande de lien / d'invitation (Canva, Goodnotes…) : prépare un e-mail pour l'enseignant.
   Paramètres sur le <form class="ca-form"> : data-objet et data-texte ({nom} {prenom} {classe} {mail} remplacés). */
(function () {
  'use strict';
  const form = document.getElementById('ca-form');
  if (!form) return;
  const DEST = 'j.francois@arnivelles.be';
  const champ = id => form.querySelector('#' + id);
  const apercu = document.getElementById('ca-apercu');
  const erreur = document.getElementById('ca-erreur');

  function message() {
    const v = {
      nom: champ('ca-nom').value.trim(), prenom: champ('ca-prenom').value.trim(),
      classe: champ('ca-classe').value.trim(), mail: champ('ca-mail').value.trim()
    };
    const remplir = s => s.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);
    const sujet = remplir(form.dataset.objet) + ` - ${v.prenom} ${v.nom} (${v.classe})`;
    const corps = `Bonjour Monsieur François,\n\n${remplir(form.dataset.texte)}\n\nNom : ${v.nom}\nPrénom : ${v.prenom}\nClasse : ${v.classe}\nAdresse mail : ${v.mail}\n\nMerci beaucoup,\n${v.prenom} ${v.nom}`;
    return { sujet, corps };
  }
  function maj() {
    const m = message();
    apercu.textContent = `À : ${DEST}\nObjet : ${m.sujet}\n\n${m.corps}`;
  }
  form.addEventListener('input', maj);
  form.addEventListener('change', maj);
  maj();

  form.addEventListener('submit', e => {
    e.preventDefault();
    const manque = [...form.querySelectorAll('input[required]:not([type=checkbox])')].filter(el => !el.value.trim());
    const coches = [...form.querySelectorAll('input[type=checkbox][required]')].filter(el => !el.checked);
    const mail = champ('ca-mail');
    let txt = '', cible = null;
    if (coches.length) { txt = coches[0].dataset.nom; cible = coches[0]; }
    else if (manque.length) { txt = 'Complète tous les champs : ' + manque.map(el => el.dataset.nom).join(', ') + '.'; cible = manque[0]; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim())) { txt = 'Ton adresse mail ne semble pas correcte.'; cible = mail; }
    erreur.textContent = txt; erreur.hidden = !txt;
    if (txt) { cible.focus(); return; }
    const m = message();
    location.href = `mailto:${DEST}?subject=${encodeURIComponent(m.sujet)}&body=${encodeURIComponent(m.corps)}`;
  });

  const copier = document.getElementById('ca-copier');
  copier.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(apercu.textContent); copier.textContent = 'Message copié ✓'; }
    catch (err) { const r = document.createRange(); r.selectNodeContents(apercu); const s = getSelection(); s.removeAllRanges(); s.addRange(r); copier.textContent = 'Message sélectionné : copie-le'; }
    setTimeout(() => { copier.textContent = 'Copier le message'; }, 2500);
  });
})();
