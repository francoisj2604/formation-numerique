/* Page Contact : prépare un e-mail pour M. François selon la personne et la raison. Rien n'est envoyé par le site. */
(function () {
  'use strict';
  const form = document.getElementById('ct-form'); if (!form) return;
  const DEST = 'j.francois@arnivelles.be', $ = id => document.getElementById(id), val = id => $(id).value.trim();
  const choix = n => (form.querySelector(`input[name="${n}"]:checked`) || {}).value;
  /* sujet · phrase de début · précis = [question, exemple, mot dans le mail] · question du message · avant d'écrire */
  const R = {
    cours: { s: 'Question sur le cours', d: 'J’ai une question sur le cours de formation numérique.', p: ['Sur quelle page ou quelle activité ?', 'ex. Les e-mails, étape 3', 'Page ou activité'], m: 'La question',
      a: 'Un mot difficile ? Sa définition est peut-être dans le <a href="lexique.html">lexique</a> ou dans les <a href="fiches-memo.html">fiches mémo</a>.' },
    absence: { s: 'Absence à rattraper', d: 'J’ai été absent(e) au cours et je voudrais savoir ce que je dois rattraper.', dp: 'Mon enfant a été absent(e) au cours. Pourriez-vous nous dire ce qu’il faut rattraper ?', dc: 'Je vous écris au sujet d’un élève absent au cours.', p: ['Quel jour ?', 'ex. vendredi 9 octobre', 'Jour d’absence'], m: 'Autre chose à préciser ?', o: 1,
      a: 'Les pages déjà vues en classe portent un cachet « Réalisé en classe » avec la date, et une coche verte dans le menu <a href="plan-des-unites.html">Unités</a>.' },
    ipad: { s: 'Souci d’iPad ou d’app', d: 'J’ai un problème avec mon iPad ou une application.', dp: 'Mon enfant a un problème avec son iPad ou une application.', p: ['Quelle app ou quel réglage ?', 'ex. Teams, Wi-Fi, batterie', 'App ou réglage'], m: 'Que se passe-t-il ? Qu’est-ce qui a déjà été essayé ?',
      a: 'iPad, chargeur ou stylet <strong>cassé ou perdu</strong> ? Il faut d’abord voir Mme la Proviseure. Pour le reste, la solution est peut-être dans l’<a href="aide-numerique.html">Aide numérique</a>.' },
    compte: { s: 'Compte ou mot de passe', d: 'J’ai un problème avec un de mes comptes.', dp: 'Mon enfant a un problème avec un de ses comptes.', p: ['Quel compte ?', 'ex. identifiant Apple', 'Compte'], m: 'Que se passe-t-il ?',
      a: 'Mot de passe oublié ? La bonne personne dépend du compte : mieux vaut utiliser le formulaire <a href="mes-identifiants.html?voir=Mots%20de%20passe%20oubli%C3%A9s%20%3F">Mots de passe oubliés</a>.' },
    jedi: { s: 'Parcours Jedi', d: 'J’ai une question sur mon parcours Jedi.', dp: 'J’ai une question sur le parcours Jedi de mon enfant.', dc: 'J’ai une question sur le parcours Jedi.', p: ['Quel badge ou quelle activité ?', 'ex. Les tailles de fichiers', 'Badge ou activité'], m: 'La question',
      a: 'Les badges et le niveau de l’élève sont dans <a href="mon-passeport-jedi.html">Mon passeport Jedi</a>. Le code d’accès ne doit jamais figurer dans l’e-mail.' },
    site: { s: 'Idée ou erreur sur le site', d: 'J’ai une remarque sur le site « Formation numérique ».', p: ['Sur quelle page ?', 'ex. La ligne du temps', 'Page'], m: 'L’idée ou l’erreur repérée',
      a: 'Merci ! Une erreur signalée, c’est un site meilleur pour toute la classe.' },
    autre: { s: '', p: ['Le sujet, en quelques mots', 'ex. sortie de classe', ''], m: 'Le message', a: 'Un bon objet aide à comprendre le message avant même de l’ouvrir. Des conseils pour bien écrire : <a href="maitriser-les-e-mails.html">Les e-mails</a>.' }
  };

  function message() {
    const q = choix('ct-qui'), k = choix('ct-raison'), r = R[k], nom = [val('ct-prenom'), val('ct-nom')].filter(Boolean).join(' ') || '…', cl = val('ct-classe'), pr = val('ct-precis'), msg = val('ct-message');
    const qui = q === 'parent' ? (val('ct-enfant') || '…') : nom;
    const sujet = (k === 'autre' ? pr || '…' : r.s) + ' - ' + qui + (q !== 'collegue' ? ` (${cl || '…'})` : '');
    const debut = q === 'parent' ? `Je suis le parent de ${qui}, en ${cl || '…'}.` : q === 'eleve' ? `Je m’appelle ${nom} et je suis en ${cl || '…'}.` : '';
    const phrase = (q === 'parent' && r.dp) || (q === 'collegue' && r.dc) || r.d || '';
    const corps = ['Bonjour Monsieur François,', [debut, phrase].filter(Boolean).join(' '), pr && r.p[2] ? `${r.p[2]} : ${pr}` : '', msg || (r.o ? '' : '…'), 'Merci d’avance pour votre réponse.', nom].filter(Boolean).join('\n\n');
    return { sujet, corps };
  }
  function maj() {
    const q = choix('ct-qui'), r = R[choix('ct-raison')], pret = !!(q && r);
    $('ct-rdv').hidden = choix('ct-raison') !== 'rdv';   // rendez-vous : pas d'e-mail, juste le lien de réservation
    $('ct-suite').hidden = !pret; $('ct-erreur').hidden = true; $('ct-fait').hidden = true;
    if (!pret) return;
    const av = q + choix('ct-raison');
    if ($('ct-avant').dataset.k !== av) { $('ct-avant').innerHTML = '<strong>Avant d’écrire</strong> ' + r.a + (q === 'parent' && ['cours', 'jedi', 'autre'].includes(choix('ct-raison')) ? ' Le cours, l’évaluation et les données sont expliqués sur la page <a href="parents.html">Pour les parents</a>.' : ''); $('ct-avant').dataset.k = av; }
    $('ct-z-enfant').hidden = q !== 'parent'; $('ct-z-classe').hidden = q === 'collegue';
    $('ct-precis-t').textContent = r.p[0]; $('ct-precis').placeholder = r.p[1];
    $('ct-message-t').textContent = r.m;
    const m = message(); $('ct-sujet').textContent = m.sujet; $('ct-corps').textContent = m.corps;
  }
  form.addEventListener('input', maj); form.addEventListener('change', maj);

  function controle() {
    const q = choix('ct-qui'), r = R[choix('ct-raison')];
    const f = [['ct-prenom', 'le prénom'], ['ct-nom', 'le nom']];
    if (q === 'parent') f.push(['ct-enfant', 'le nom de l’élève']);
    if (q !== 'collegue') f.push(['ct-classe', 'la classe']);
    if (choix('ct-raison') === 'autre') f.push(['ct-precis', 'le sujet']);
    if (!r.o) f.push(['ct-message', 'le message']);
    const m = f.filter(x => !val(x[0]));
    $('ct-erreur').hidden = !m.length; $('ct-fait').hidden = true;
    if (m.length) { $('ct-erreur').textContent = 'Il manque encore : ' + m.map(x => x[1]).join(', ') + '.'; $(m[0][0]).focus(); }
    return !m.length;
  }
  const fait = t => { $('ct-fait').textContent = t; $('ct-fait').hidden = false; };
  form.addEventListener('submit', e => {
    e.preventDefault(); if (!controle()) return;
    const m = message();
    location.href = `mailto:${DEST}?subject=${encodeURIComponent(m.sujet)}&body=${encodeURIComponent(m.corps.replace(/\n/g, '\r\n'))}`;
    fait('L’e-mail s’ouvre dans l’app de messagerie : il reste à le relire, puis à toucher « Envoyer ». Rien ne s’ouvre ? Le bouton « Copier le message » permet de le coller ailleurs.');
  });
  $('ct-copier').addEventListener('click', async () => {
    if (!controle()) return;
    const m = message();
    try { await navigator.clipboard.writeText(`À : ${DEST}\nObjet : ${m.sujet}\n\n${m.corps}`); fait('Message copié : il reste à le coller dans un nouvel e-mail.'); }
    catch (err) { const s = getSelection(), g = document.createRange(); g.selectNodeContents($('ct-corps')); s.removeAllRanges(); s.addRange(g); fait('Le message est sélectionné : il reste à le copier, puis à le coller dans un nouvel e-mail.'); }
  });
  maj();
})();
