/* « Saurais-tu repérer les pièges ? » (Maîtriser les e-mails) : lecture guidée d'un faux e-mail.
   Une question à la fois, correction tout de suite : simple exercice, ne compte pas pour le badge.
   z = passage mis en évidence dans l'e-mail ; r = réponses, la bonne en premier (mélangées à l'affichage) ; ok = passage normal. */
(function () {
  const jeu = document.getElementById('pg-jeu'); if (!jeu) return;
  const CLE = 'fn-pieges-mail';
  const Q = [
    { z: 'de', x: 'support@micros0ft-verification.com', q: 'Qu’est-ce qui cloche dans cette adresse ?',
      r: ['Un zéro remplace une lettre « o »', 'Il manque l’arobase', 'Elle n’a pas de majuscule'],
      e: 'Le nom affiché, « Assistance Microsoft », peut être inventé. Lis toujours l’adresse complète.', b: 'Une adresse qui imite Microsoft' },
    { z: 'a', ok: 1, x: 'À : eleve@student.arnivelles.be', q: 'Et cette ligne, est-ce un piège ?',
      r: ['Non, c’est l’adresse de l’élève', 'Oui, l’adresse est mal écrite', 'Oui, cette ligne devrait être vide'],
      e: 'Cette ligne est normale. Mais attention : recevoir un message à la bonne adresse ne prouve pas qu’il est honnête.', b: '' },
    { z: 'objet', x: 'URGENT ! Ton compte sera supprimé !', q: 'Pourquoi cet objet est-il écrit ainsi ?',
      r: ['Pour te faire agir sans réfléchir', 'Pour t’aider à classer le message', 'Pour te remercier de ta visite'],
      e: 'L’urgence et la peur sont des pièges classiques. Prends le temps de vérifier.', b: 'Un message qui met la pression' },
    { z: 'mdp', x: 'Tu dois confirmer ton mot de passe', q: 'Que penses-tu de cette demande ?',
      r: ['Un vrai service ne demande pas ça par e-mail', 'C’est normal si le compte a un problème', 'C’est normal si le message est poli'],
      e: 'Ton mot de passe reste secret : on ne le donne jamais à la suite d’un e-mail.', b: 'Une demande de mot de passe' },
    { z: 'lien', x: 'Vérifier mon compte maintenant', q: 'Pourquoi ne faut-il pas toucher ce lien ?',
      r: ['Il peut mener vers un faux site', 'Il est écrit en bleu', 'Il est placé trop bas dans le message'],
      e: 'Le texte d’un lien ne montre pas sa vraie destination. Pour vérifier ton compte, ouvre toi-même l’app ou le site officiel.', b: 'Un lien qui cache sa destination' },
    { z: '', x: '', q: 'Tu as reçu ce message. Que fais-tu ?',
      r: ['Je le signale et je préviens un adulte', 'Je réponds pour demander si c’est vrai', 'Je l’envoie à mes amis pour les avertir'],
      e: 'Répondre montre que ton adresse est active. Transférer le message fait circuler le piège.', b: '' }
  ];
  const fin = s => s.replace(/« /g, '«\u00a0').replace(/ ([»:?!])/g, '\u00a0$1');
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = { poub: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>', doss: '<path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', rep: '<path d="m9 17-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>', ecr: '<path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7"/><path d="M18.4 2.6a2 2 0 0 1 3 3L12 15l-4 1 1-4z"/>', ret: '<path d="m15 18-6-6 6-6"/>', ok: '<path d="M20 6 9 17l-5-5"/>', raz: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>' };
  const melange = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* rep[i] = numéro de la réponse choisie (0 = la bonne) ; ordres[i] = ordre d'affichage */
  let e = neuf();
  function neuf() { return { i: 0, rep: [], ordres: Q.map(q => melange(q.r.length)) }; }
  try { const l = JSON.parse(localStorage.getItem(CLE)); if (l && l.ordres.length === Q.length && l.ordres.every((o, k) => o.length === Q[k].r.length) && l.i >= 0 && l.i <= Q.length) e = l; } catch (x) { /* rien de gardé */ }
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(e)); } catch (x) { /* stockage refusé */ } };

  jeu.innerHTML = fin(`<div class="pg-ipad" role="group" aria-label="Faux e-mail affiché sur un iPad"><div class="pg-ecran">
    <div class="pg-barre"><span class="pg-ret">${svg(I.ret)}Réception</span>${svg(I.poub)}${svg(I.doss)}${svg(I.rep)}${svg(I.ecr)}</div>
    <div class="pg-msg">
      <div class="pg-tete"><span class="pg-av" aria-hidden="true">A</span><div><strong>Assistance Microsoft</strong><span data-z="de">support@micros0ft-verification.com</span><span data-z="a">À : eleve@student.arnivelles.be</span></div></div>
      <p class="pg-objet"><span data-z="objet">URGENT ! Ton compte sera supprimé !</span></p>
      <p>Bonjour,</p>
      <p>Nous avons détecté un problème avec ton compte scolaire. <span data-z="mdp">Tu dois confirmer ton mot de passe</span> dans les 30 prochaines minutes, sinon ton compte sera définitivement supprimé.</p>
      <p>Clique immédiatement sur le lien suivant :</p>
      <p><span class="pg-lien" data-z="lien">Vérifier mon compte maintenant</span></p>
      <p>Service de sécurité Microsoft</p>
    </div></div></div><div class="pg-cote"></div>`);
  const cote = jeu.querySelector('.pg-cote');

  function mail() {
    jeu.querySelectorAll('[data-z]').forEach(s => {
      const k = Q.findIndex(q => q.z === s.dataset.z), vu = e.rep[k] !== undefined;
      s.classList.toggle('pg-ici', k === e.i && !vu);
      s.classList.toggle('pg-piege', vu && !Q[k].ok); s.classList.toggle('pg-normal', vu && !!Q[k].ok);
    });
  }
  function afficher(focus) {
    mail();
    if (e.i >= Q.length) {
      const n = Q.filter((q, k) => e.rep[k] === 0).length;
      cote.innerHTML = fin(`<h3 tabindex="-1">${n === Q.length ? 'Bravo, rien ne t’a échappé !' : n > 3 ? 'Bien joué !' : 'Tu progresses !'}</h3><p>Tu as ${n} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''} sur ${Q.length}. Ce faux e-mail contenait quatre pièges :</p>
        <ul class="pg-bilan">${Q.filter(q => q.b).map(q => `<li>${q.b}</li>`).join('')}</ul>
        <p>Un seul de ces indices suffit pour te méfier.</p><button type="button" class="btn ghost" data-a="raz">${svg(I.raz)}Recommencer</button>`);
    } else {
      const q = Q[e.i], r = e.rep[e.i], vu = r !== undefined;
      cote.innerHTML = fin(`<p class="pg-num">Question ${e.i + 1} sur ${Q.length}</p>${q.x ? `<p class="pg-extrait">${q.x}</p>` : ''}<h3 tabindex="-1">${q.q}</h3>
        <div class="pg-rep">${e.ordres[e.i].map(k => `<button type="button" class="pg-o${vu && k === 0 ? ' juste' : vu && k === r ? ' faux' : ''}" data-r="${k}"${vu ? ' disabled' : ''}>${q.r[k]}${vu && k === 0 ? svg(I.ok) : ''}</button>`).join('')}</div>
        <div class="pg-retour" aria-live="polite">${vu ? retour(q, r) : ''}</div>`);
    }
    if (focus) cote.querySelector('h3').focus({ preventScroll: true });
  }
  const retour = (q, r) => `<p><strong>${r === 0 ? 'Exact !' : 'Pas tout à fait.'}</strong> ${q.e}</p><button type="button" class="btn" data-a="suite">${e.i + 1 < Q.length ? 'Question suivante' : 'Voir le bilan'}</button>`;

  jeu.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.r !== undefined && e.rep[e.i] === undefined) {
      const q = Q[e.i], r = +b.dataset.r; e.rep[e.i] = r; garder(); mail();
      cote.querySelectorAll('.pg-o').forEach(o => { o.disabled = true; if (o.dataset.r === '0') { o.classList.add('juste'); o.insertAdjacentHTML('beforeend', svg(I.ok)); } else if (o === b) o.classList.add('faux'); });
      const z = cote.querySelector('.pg-retour'); z.innerHTML = fin(retour(q, r)); z.querySelector('button').focus({ preventScroll: true });
    } else if (b.dataset.a === 'suite') { e.i++; garder(); afficher(true); }
    else if (b.dataset.a === 'raz') { e = neuf(); garder(); afficher(true); }
  });
  afficher();
})();
