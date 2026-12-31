/* Rechercher et vérifier une info (S2) : onglets, exercices, grilles d'enquête (score « Fiabi-Score »,
   méthode adaptée de la fiche « Une info fiable ? » d'eSCIENCES.be, CC BY-NC-SA 4.0), corrigés, fiche + PDF, quiz.
   Tout reste sur l'appareil (localStorage). */
/* Corrigés des 6 documents simulés : [réponse(s) acceptée(s), explication] */
window.RC_CORRIGES = {
  doc1: {
    q1: ['trouve', 'Le <strong>Centre apicole régional</strong> : son nom et son logo sont en haut de la fiche.'],
    q2: ['oui', 'La recherche montre une association qui étudie les abeilles depuis 1985 : c’est sa mission. <b>+2</b>'],
    q3: ['oui', 'Mise à jour en mars 2026 : c’est récent.'],
    q4: ['informer', 'Une fiche pour reconnaître le frelon. Rien à vendre.'],
    q5: ['oui', 'Une ligne « Sources » cite le Muséum et l’Observatoire.'],
    q5b: ['pareil', 'La fiche du Muséum dit la même chose. <b>+2</b>'],
    pieges: [[], 'Aucun piège : un titre calme, pas de chiffre inventé, rien à vendre.'],
    sa: ['pareil', 'Un service public dit pareil. <b>+4</b>'],
    sb: ['pareil', 'Un magazine scientifique, d’un autre auteur, dit pareil. <b>+4</b>'],
    lettre: 'A', calcul: 'Calcul : 8 − 0 + 8 = 16 / 16.', retenir: 'Auteur sérieux, date récente, sources qui se vérifient et confirmation ailleurs : tous les indices sont là.'
  },
  doc2: {
    q1: ['trouve', '<strong>FrelonStop SRL</strong>, en bas de la page.'],
    q2: ['non', 'C’est un magasin : son métier est de vendre, pas d’étudier les frelons.'],
    q3: ['sans', 'Aucune date sur la page.'],
    q4: ['vendre', 'Un prix, un bouton « Acheter », « Stock limité »…'],
    q5: ['non', 'Aucune source : d’où vient le chiffre de 92 % ?'],
    q5b: [null, 'Pas de source à ouvrir.'],
    pieges: [[0, 1, 2, 4], 'Titre choc (« INCROYABLE », « 100 % »), peur et urgence (« attaquent nos enfants », « commandez vite »), chiffre sans origine (92 %) et produit à vendre : 4 pièges = −8.'],
    sa: ['autre', 'Le service public dit autre chose : aucun piège n’élimine tous les frelons. <b>stop</b>'],
    sb: ['rien', 'Le même texte et la même photo : c’est une copie, elle ne compte pas.'],
    lettre: 'E', calcul: 'Calcul : 1 − 8 + 0 = 0 (on ne descend pas sous 0). Et le garde-fou 1 (stop) donne E de toute façon.', retenir: 'Une page qui veut te vendre quelque chose n’est pas une source d’information.'
  },
  doc3: {
    q1: ['trouve', 'La chaîne <strong>SciencesExpress</strong>.'],
    q2: [['nsp', 'non'], 'On ne sait rien de Léo, à part qu’il est « passionné » : impossible de dire s’il est sérieux sur ce sujet. « Non » donne aussi 0 point.'],
    q3: ['oui', '2019 : pour reconnaître un frelon, une vidéo de quelques années convient.'],
    q4: ['informer', 'Elle explique comment reconnaître le frelon.'],
    q5: ['non', 'La description ne cite aucune source.'],
    q5b: [null, 'Pas de source à ouvrir.'],
    pieges: [[], 'Pas de piège : titre calme, pas de chiffres. Demander de s’abonner n’est pas un produit lié à l’info.'],
    sa: ['pareil', 'Le service public dit pareil. <b>+4</b>'],
    sb: ['rien', 'Le forum ne parle pas du sujet : 0.'],
    lettre: 'C', calcul: 'Calcul : 3 − 0 + 4 = 7 / 16.', retenir: 'L’info est sans doute juste, mais l’auteur est inconnu et sans sources : utilise-la avec prudence.'
  },
  doc4: {
    q1: ['trouve', '<strong>Radio Explora</strong>, émission « Les Petits Curieux ».'],
    q2: ['oui', 'Une radio publique éducative et une biologiste spécialiste des abeilles. <b>+2</b>'],
    q3: ['oui', 'Avril 2025, et ce sujet ne change pas vite.'],
    q4: ['informer', 'L’épisode explique un comportement des abeilles.'],
    q5: ['oui', 'Les travaux de Karl von Frisch sont cités.'],
    q5b: ['pareil', 'L’encyclopédie confirme ce que dit l’épisode. <b>+2</b>'],
    pieges: [[], 'Aucun piège.'],
    sa: ['pareil', 'Le magazine scientifique dit pareil. <b>+4</b>'],
    sb: ['rien', 'Le site B a copié le site A mot pour mot : une copie ne compte pas.'],
    lettre: 'B', calcul: 'Calcul : 8 − 0 + 4 = 12 / 16.', retenir: 'Une copie ne compte pas : il fallait un deuxième site d’un autre auteur pour obtenir A.'
  },
  doc5: {
    q1: ['trouve', 'Un particulier : le compte <strong>@marco_du_92</strong>.'],
    q2: [['non', 'nsp'], 'Un compte personnel qui parle surtout de voitures : ce n’est pas un spécialiste.'],
    q3: ['oui', 'Il y a 2 jours : la date convient… mais ça ne suffit pas !'],
    q4: ['peur', '« ALERTE », des majuscules, « avant qu’ils suppriment » : le post veut faire peur.'],
    q5: ['non', 'Aucune source pour le chiffre ni pour l’histoire du voisin.'],
    q5b: [null, 'Pas de source à ouvrir.'],
    pieges: [[1, 2, 3], 'La peur et l’urgence (« PARTAGEZ »), un chiffre sans origine (1 sur 10) et une image sortie de son contexte (un frelon géant photographié au Japon) : 3 pièges = −6.'],
    sa: ['autre', 'Le service public dit autre chose sur le danger du venin. <b>stop</b>'],
    sb: ['rien', 'Le journal n’en parle pas : 0.'],
    lettre: 'E', calcul: 'Calcul : 2 − 6 + 0 = 0, et le garde-fou 1 (stop) donne E.', retenir: 'Beaucoup de partages ne rendent pas une info vraie. Ne partage pas !'
  },
  doc6: {
    q1: ['non', 'Une IA n’est pas un auteur : personne n’est responsable du texte.'],
    q2: [['nsp', 'non'], 'On ne peut pas savoir : l’IA n’est spécialiste de rien et ne dit pas d’où viennent ses infos.'],
    q3: ['sans', 'Pas de date : on ne sait pas de quand datent ses infos.'],
    q4: ['informer', 'Elle essaie de répondre à ta question.'],
    q5: ['oui', 'Elle cite une étude de l’Université de Liège.'],
    q5b: ['ferme', 'Impossible de trouver cette étude : elle n’existe peut-être pas. 0 point.'],
    pieges: [[2], 'Un chiffre sans origine : 85 %, avec une étude introuvable. −2'],
    sa: ['pareil', 'Le service public confirme que le frelon chasse les abeilles. <b>+4</b>'],
    sb: ['rien', 'Le site B ne confirme ni le chiffre ni l’étude : 0.'],
    lettre: 'D', calcul: 'Calcul : 2 − 2 + 4 = 4 / 16.', retenir: 'L’IA a raison sur le fond, mais elle a inventé un chiffre et une source. Utilise-la pour démarrer, jamais comme preuve.'
  }
};
(function () {
  const racine = document.querySelector('.rc');
  if (!racine) return;
  const $ = s => racine.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lire = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };

  /* ---------- Onglets ---------- */
  function onglet(id) {
    racine.querySelectorAll(':scope > section').forEach(s => { s.hidden = s.id !== id; });
    racine.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === id)));
  }
  const haut = () => { const t = $('.ar-tete'); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 90, behavior: 'instant' }); };
  racine.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => onglet(b.dataset.tab)));
  racine.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { onglet(b.dataset.go); haut(); }));
  const depuisAdresse = () => { const id = location.hash.slice(1); if (racine.querySelector(`[data-tab="${id}"]`)) { onglet(id); setTimeout(haut, 120); } };
  window.addEventListener('hashchange', depuisAdresse);
  if (location.hash) window.addEventListener('load', depuisAdresse);

  /* ---------- 01 Résultats de recherche ---------- */
  racine.querySelectorAll('.rc-res').forEach(b => b.addEventListener('click', () => {
    racine.querySelectorAll('.rc-res').forEach(x => { x.classList.remove('choisi', 'bon', 'faux'); x.nextElementSibling.hidden = true; });
    b.classList.add('choisi', b.dataset.res === 'bon' ? 'bon' : 'faux');
    b.nextElementSibling.hidden = false;
  }));

  /* ---------- 01 Le nom du site dans l'adresse ---------- */
  racine.querySelectorAll('.rc-urls > li').forEach(li => {
    const retour = li.querySelector('.rc-url-retour');
    li.querySelectorAll('[data-seg]').forEach(b => b.addEventListener('click', () => {
      li.querySelectorAll('[data-seg]').forEach(x => x.classList.remove('bon', 'faux'));
      const ok = b.dataset.seg === 'site';
      b.classList.add(ok ? 'bon' : 'faux');
      if (!ok) li.querySelector('[data-seg="site"]').classList.add('indice');
      retour.hidden = false;
      retour.className = 'rc-url-retour ' + (ok ? 'ok' : 'ko');
      retour.innerHTML = ok ? '<strong>Oui !</strong> ' + esc(li.dataset.msg)
        : '<strong>Pas tout à fait.</strong> ' + (b.dataset.seg === 'ext' ? 'L’extension (.be, .com…) ne dit pas qui publie.' : b.dataset.seg === 'chemin' ? 'Ce qui suit le « / » indique la page dans le site.' : 'Le début de l’adresse ne dit pas qui publie.') + ' Le nom du site est juste avant l’extension finale.';
    }));
  });

  /* ---------- 02 Fait ou avis (cartes à classer, jeux.js) ---------- */
  const faZone = $('.rc-fa'), faJeu = document.createElement('div');
  const faItems = [...faZone.children].map(li => ({ t: li.querySelector('p').innerHTML, c: li.dataset.bon === 'fait' ? 0 : 1, e: li.dataset.bon === 'fait' ? 'C’est un fait : on peut le vérifier.' : 'C’est un avis : on peut ne pas être d’accord.' }));
  $('#rc-fa-res').remove(); $('#rc-fa-raz').remove(); faJeu.id = 'rc-fa-jeu'; faZone.replaceWith(faJeu);
  Formats.simple(faJeu, 'fn-ex-rc-fa', { id: 'rc-fa', f: 'cartes', cats: ['Un fait', 'Un avis'], items: faItems });
  racine.querySelectorAll('.rc-urls').forEach(Formats.pas);

  /* ---------- La grille d'enquête ---------- */
  const QS = [
    { id: 'q1', n: 1, t: 'Qui publie cette page ?', aide: 'Regarde le logo, le bas de la page ou « À propos ».', o: [['trouve', 'Je trouve', 1], ['non', 'Je ne trouve pas', 0]], champ: 'Qui publie ?' },
    { id: 'q2', n: 2, t: 'Est-il sérieux sur ce sujet ?', aide: 'Tape son nom dans un moteur de recherche : que disent d’autres sites de lui ?', o: [['oui', 'Oui', 2], ['non', 'Non', 0], ['nsp', 'Je ne sais pas', 0]] },
    { id: 'q3', n: 3, t: 'La date convient-elle à mon sujet ?', aide: 'Sous le titre, en bas de l’article, « mis à jour le ». Une découverte récente demande une info récente.', o: [['oui', 'Oui', 1], ['ancienne', 'Non, trop ancienne', 0], ['sans', 'Pas de date', 0]], champ: 'Date trouvée' },
    { id: 'q4', n: 4, t: 'À quoi sert surtout cette page ?', aide: 'Indices : un bouton « Acheter », des publicités, des blagues, des titres qui choquent.', o: [['informer', 'M’informer, m’expliquer', 1], ['vendre', 'Me vendre quelque chose', 0], ['convaincre', 'Me convaincre', 0], ['divertir', 'Me divertir', 0], ['peur', 'Me faire peur ou me fâcher', 0]] },
    { id: 'q5', n: 5, t: 'La page dit-elle d’où viennent ses infos ?', aide: 'Des liens dans le texte, une partie « Sources », des notes, des études citées.', o: [['oui', 'Oui', 1], ['non', 'Non', 0]] },
    { id: 'q5b', t: 'Si oui, ouvre une de ces sources. Elle dit :', o: [['pareil', 'La même chose que la page', 2], ['autre', 'Autre chose', 'stop'], ['ferme', 'Je n’ai pas pu l’ouvrir', 0]] }
  ];
  const PIEGES = ['<strong>Un titre choc</strong> qui promet plus que le texte', '<strong>La peur, la colère ou l’urgence</strong> (« Partage vite ! »)', '<strong>Des chiffres sans origine</strong> (« 90 % des gens… »)', '<strong>Une image douteuse</strong> : retouchée, sortie de son contexte, créée par IA sans le dire', '<strong>Un produit à vendre</strong> lié directement à l’info'];
  const SITE_O = [['pareil', 'Dit pareil', 4], ['autre', 'Dit autre chose', 'stop'], ['rien', 'N’en parle pas, ou c’est une copie', 0]];
  const ENCORE = ['qui publie la page', 'un autre site sérieux', 'la date', 'une image', 'les sources citées', 'rien : c’est bon'];
  const LETTRES = { A: ['Très fiable', 'Je peux l’utiliser.'], B: ['Fiable', 'Je peux l’utiliser.'], C: ['Moyen', 'Je l’utilise avec prudence.'], D: ['Faible', 'Je vérifie encore avant de l’utiliser.'], E: ['Très faible', 'Je ne l’utilise pas.'] };
  const pt = v => v === 'stop' ? '<b class="rc-pt stop">stop</b>' : `<b class="rc-pt${v ? '' : ' zero'}">${v ? '+' + v : '0'}</b>`;
  const puce = (type, nom, val, txt, extra = '') => `<label class="rc-puce"><input type="${type}" name="${nom}" value="${val}"><span>${txt}</span>${extra}</label>`;

  function grilleHTML(id, complet) {
    const n = k => `${id}-${k}`;
    const champ = (k, label, cls = '', ph = '') => `<label class="rc-champ ${cls}"><span>${label}</span><input type="text" name="${n(k)}" autocomplete="off" placeholder="${ph}"></label>`;
    let h = '';
    if (complet) h += `<div class="mi-carte"><div class="rc-entete">${champ('nom', 'Nom et prénom', 'large')}${champ('classe', 'Classe')}<label class="rc-champ"><span>Date</span><input type="date" name="${n('date')}"></label></div>
      <div class="rc-verif"><h4>Ce que je vérifie</h4>${champ('recherche', 'Ma recherche', 'large', 'Ce que je cherche')}${champ('site', 'Le nom du site', 'large', 'ex. : Wikipédia, RTBF')}${champ('info', 'L’info, en quelques mots', 'large')}
      <div class="rc-ligne"><span>Utile pour ma recherche ?</span>${puce('radio', n('utile'), 'oui', 'Oui')}${puce('radio', n('utile'), 'non', 'Non : je change de page')}</div>
      <div class="rc-ligne"><span>C’est :</span>${puce('radio', n('nature'), 'fait', 'un fait')}${puce('radio', n('nature'), 'avis', 'un avis')}</div></div></div>`;
    h += `<div class="mi-carte rc-grille"><h4 class="rc-etape"><span class="rc-n">1</span>J’observe la page <em>jusqu’à 8 points</em></h4><ol class="rc-qs">`;
    QS.forEach(q => {
      h += `<li class="rc-q${q.n ? '' : ' rc-q-sous'}" data-q="${q.id}">${q.n ? `<span class="rc-qn">${q.n}</span>` : ''}<div><p class="rc-qt">${q.t}</p>${q.aide ? `<p class="rc-qa">${q.aide}</p>` : ''}
        <div class="rc-puces">${q.o.map(([v, t, p]) => puce('radio', n(q.id), v, t, pt(p))).join('')}</div>${complet && q.champ ? champ(q.id + 't', q.champ, 'large') : ''}<p class="rc-pourquoi" hidden></p></div></li>`;
    });
    h += `</ol><p class="rc-sous-total">Total de l’étape 1 : <b data-out="e1">0</b> / 8</p></div>`;
    h += `<div class="mi-carte rc-grille"><h4 class="rc-etape"><span class="rc-n">2</span>Je repère les pièges <em>−2 par piège</em></h4><p class="rc-qa">Coche seulement ce que tu vois <strong>vraiment</strong>.</p>
      <ul class="rc-pieges" data-q="pieges">${PIEGES.map((t, i) => `<li>${puce('checkbox', n('p' + i), '1', t, '<b class="rc-pt moins">−2</b>')}</li>`).join('')}</ul><p class="rc-pourquoi" data-pq="pieges" hidden></p>
      <p class="rc-sous-total">Pièges : <b data-out="p">0</b></p></div>`;
    h += `<div class="mi-carte rc-grille"><h4 class="rc-etape"><span class="rc-n">3</span>Je vérifie ailleurs <em>jusqu’à 8 points</em></h4><p class="rc-qa">Cherche la même info sur <strong>2 sites d’autres auteurs</strong>. Une copie (même texte, même photo) ne compte pas.</p>
      <div class="rc-sites">${['sa', 'sb'].map((k, i) => `<div class="rc-site-box" data-q="${k}"><p class="rc-qt">Site ${'AB'[i]}</p>${complet ? champ(k + 'nom', 'Nom du site', 'large') : ''}<div class="rc-puces col">${SITE_O.map(([v, t, p]) => puce('radio', n(k), v, t, pt(p))).join('')}</div><p class="rc-pourquoi" hidden></p></div>`).join('')}</div>
      <p class="rc-sous-total">Sites A + B : <b data-out="ab">0</b> / 8</p></div>`;
    h += `<div class="mi-carte rc-grille rc-bilan"><h4 class="rc-etape"><span class="rc-n">4</span>Mon score</h4>
      <p class="rc-formule"><span>Étape 1 <b data-out="e1">0</b></span><b>−</b><span>Pièges <b data-out="p2">0</b></span><b>+</b><span>Sites <b data-out="ab">0</b></span><b>=</b><span class="rc-tot">Total <b data-out="tot">0</b> <small>/ 16</small></span></p>
      <div class="rc-lettre" data-out="lettre"></div>`;
    if (complet) h += `<div class="rc-q6"><p class="rc-qt"><span class="rc-qn">6</span>Pourquoi cette lettre ? Cite un indice que tu as trouvé.</p><p class="rc-qa">Exemples : « deux sites sérieux disent la même chose », « je n’ai pas trouvé l’auteur », « le titre est exagéré ».</p>
        <label class="rc-champ large"><span class="sr-only">Ma lettre est … parce que</span><textarea name="${n('pourquoi')}" rows="3" placeholder="Ma lettre est … parce que …"></textarea></label>
        <p class="rc-qt"><span class="rc-qn">7</span>Que dois-je encore vérifier ?</p><div class="rc-puces">${ENCORE.map((t, i) => puce('checkbox', n('v' + i), '1', t)).join('')}</div></div>`;
    h += `<p class="cx-actions">${complet ? '<button type="button" class="btn" data-act="pdf">Télécharger mon PDF</button>' : '<button type="button" class="btn" data-act="corrige">Voir le corrigé</button>'}<button type="button" class="tf-btn" data-act="effacer">${complet ? 'Nouvelle enquête (tout effacer)' : 'Effacer mes réponses'}</button><span class="rc-statut" aria-live="polite"></span></p>
      <div class="rc-corrige-bilan" hidden></div></div>`;
    return h;
  }

  function calcul(st, id) {
    const v = k => st[`${id}-${k}`];
    const val = (o, x) => { const f = o.find(e => e[0] === x); return f ? f[2] : 0; };
    let e1 = 0, stop = false;
    QS.forEach(q => { const x = v(q.id); if (!x || (q.id === 'q5b' && v('q5') !== 'oui')) return; const p = val(q.o, x); if (p === 'stop') stop = true; else e1 += p; });
    const nbP = PIEGES.filter((_, i) => v('p' + i)).length;
    let ab = 0, zeroAB = true;
    ['sa', 'sb'].forEach(k => { const p = val(SITE_O, v(k)); if (p === 'stop') stop = true; else { ab += p; if (p) zeroAB = false; } });
    const tot = Math.max(0, e1 - 2 * nbP + ab);
    let L = tot >= 14 ? 'A' : tot >= 11 ? 'B' : tot >= 7 ? 'C' : tot >= 3 ? 'D' : 'E', garde = '';
    if (stop) { L = 'E'; garde = 'Garde-fou 1 : tu as obtenu « stop », ta lettre est E.'; }
    else if (zeroAB && 'ABC'.includes(L)) { L = 'D'; garde = 'Garde-fou 2 : les sites A et B ont 0 point, ta lettre ne peut pas dépasser D.'; }
    const manque = ['q1', 'q2', 'q3', 'q4', 'q5', 'sa', 'sb'].filter(k => !v(k)).length + (v('q5') === 'oui' && !v('q5b') ? 1 : 0);
    return { e1, nbP, ab, tot, L, garde, manque };
  }

  const zones = [];
  racine.querySelectorAll('[data-enquete]').forEach(zone => {
    const id = zone.dataset.enquete, complet = zone.hasAttribute('data-complet'), CLE = 'fn-enquete-' + id;
    zone.innerHTML = grilleHTML(id, complet);
    let st = lire(CLE), corrige = false;
    const champs = [...zone.querySelectorAll('input, textarea')];
    const charger = () => champs.forEach(el => {
      const x = st[el.name];
      if (el.type === 'radio') el.checked = x === el.value; else if (el.type === 'checkbox') el.checked = !!x; else el.value = x || '';
    });
    const out = (k, t) => zone.querySelectorAll(`[data-out="${k}"]`).forEach(e => { e.innerHTML = t; });
    function maj() {
      const sous = zone.querySelector('[data-q="q5b"]');
      sous.classList.toggle('inactif', st[`${id}-q5`] !== 'oui');
      const r = calcul(st, id);
      out('e1', r.e1); out('p', r.nbP ? `${r.nbP} × 2 = −${r.nbP * 2}` : 'aucun'); out('p2', r.nbP * 2); out('ab', r.ab); out('tot', r.tot);
      const [nom, conseil] = LETTRES[r.L];
      out('lettre', r.manque ? `<p class="rc-attente">Réponds encore à ${r.manque} question${r.manque > 1 ? 's' : ''} pour obtenir ta lettre.</p>`
        : `<b class="rc-badge rc-l${r.L}">${r.L}</b><div><strong>${nom}</strong><span>${conseil}</span>${r.garde ? `<small>${r.garde}</small>` : ''}</div>`);
      zone.querySelectorAll('.rc-puce').forEach(l => l.classList.toggle('coche', l.querySelector('input').checked));
      if (corrige) montrerCorrige(); 
    }
    champs.forEach(el => el.addEventListener(el.type === 'radio' || el.type === 'checkbox' || el.type === 'date' ? 'change' : 'input', () => {
      if (el.type === 'radio') st[el.name] = el.value; else if (el.type === 'checkbox') st[el.name] = el.checked; else st[el.name] = el.value;
      ecrire(CLE, st); maj();
    }));
    const statut = zone.querySelector('.rc-statut');
    zone.querySelector('[data-act="effacer"]').addEventListener('click', () => {
      if (complet && !confirm('Effacer toute ta fiche pour commencer une nouvelle enquête ?')) return;
      st = {}; ecrire(CLE, st); corrige = false; charger(); cacherCorrige(); maj(); statut.textContent = 'Réponses effacées.';
    });

    /* corrigé des documents simulés */
    const K = (window.RC_CORRIGES || {})[id];
    function cacherCorrige() {
      zone.querySelectorAll('.rc-pourquoi').forEach(p => { p.hidden = true; });
      zone.querySelectorAll('.rc-puce').forEach(l => l.classList.remove('bon', 'faux'));
      zone.querySelector('.rc-corrige-bilan').hidden = true;
      const b = zone.querySelector('[data-act="corrige"]'); if (b) b.textContent = 'Voir le corrigé';
    }
    function montrerCorrige() {
      if (!K) return;
      const marque = (nom, bonnes) => zone.querySelectorAll(`input[name="${nom}"]`).forEach(inp => {
        const l = inp.closest('.rc-puce'), ok = bonnes.includes(inp.value);
        l.classList.toggle('bon', ok); l.classList.toggle('faux', inp.checked && !ok);
      });
      ['q1', 'q2', 'q3', 'q4', 'q5', 'q5b', 'sa', 'sb'].forEach(k => {
        const [rep, pourquoi] = K[k], bonnes = [].concat(rep || []);
        marque(`${id}-${k}`, bonnes);
        const p = zone.querySelector(`[data-q="${k}"] .rc-pourquoi`); p.hidden = false; p.innerHTML = pourquoi;
      });
      PIEGES.forEach((_, i) => {
        const inp = zone.querySelector(`input[name="${id}-p${i}"]`), l = inp.closest('.rc-puce'), ok = K.pieges[0].includes(i);
        l.classList.toggle('bon', ok); l.classList.toggle('faux', inp.checked && !ok);
      });
      const pp = zone.querySelector('[data-pq="pieges"]'); pp.hidden = false; pp.innerHTML = K.pieges[1];
      const mien = calcul(st, id), bil = zone.querySelector('.rc-corrige-bilan');
      bil.hidden = false;
      bil.innerHTML = `<b class="rc-badge rc-l${K.lettre}">${K.lettre}</b><div><strong>Lettre attendue : ${K.lettre} (${LETTRES[K.lettre][0].toLowerCase()})</strong><span>${K.calcul}</span><span>${K.retenir}</span><span>Retourne aux étapes 1, 2 et 3 : une explication s’affiche sous chaque question.</span>${mien.manque ? '' : `<small>${mien.L === K.lettre ? 'Tu as trouvé la bonne lettre. Bravo !' : `Ta lettre : ${mien.L}. Compare tes réponses en rouge avec celles en vert.`}</small>`}</div>`;
      const b = zone.querySelector('[data-act="corrige"]'); if (b) b.textContent = 'Cacher le corrigé';
    }
    const bc = zone.querySelector('[data-act="corrige"]');
    if (bc) bc.addEventListener('click', () => { corrige = !corrige; if (corrige) { montrerCorrige(); bil(); } else cacherCorrige(); });
    const bil = () => zone.querySelector('.rc-corrige-bilan').scrollIntoView({ block: 'nearest' });

    /* PDF de la fiche */
    const bp = zone.querySelector('[data-act="pdf"]');
    if (bp) bp.addEventListener('click', () => {
      statut.textContent = 'Préparation du PDF…';
      chargerPDF().then(() => {
        const blob = creerPDF(st, id), url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'ma-fiche-une-info-fiable.pdf'; a.textContent = 'Télécharger à nouveau';
        statut.replaceChildren(document.createTextNode('PDF prêt. '), a); a.click();
        setTimeout(() => URL.revokeObjectURL(url), 600000);
      }).catch(e => { console.error(e); statut.textContent = 'Le PDF n’a pas pu être créé. Réessaie dans un instant.'; });
    });
    charger(); maj();
    zones.push(zone);
  });

  /* ---------- Choix du document simulé ---------- */
  racine.querySelectorAll('[data-doc]').forEach(b => b.addEventListener('click', () => {
    racine.querySelectorAll('[data-doc]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    racine.querySelectorAll('[data-docpanel]').forEach(p => { p.hidden = p.dataset.docpanel !== b.dataset.doc; });
  }));

  /* ---------- PDF (jsPDF chargé à la demande) ---------- */
  let chargement;
  function chargerPDF() {
    if (window.jspdf) return Promise.resolve();
    if (!chargement) chargement = new Promise((ok, ko) => {
      const s = document.createElement('script');
      s.src = (document.body.dataset.root || '') + 'assets/js/vendor/jspdf-autotable.min.js?v=0f79c3f6';
      s.onload = ok; s.onerror = ko; document.head.appendChild(s);
    });
    return chargement;
  }
  const propre = s => (s || '').replace(/<[^>]+>/g, '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—−]/g, '-').replace(/œ/g, 'oe').replace(/…/g, '...').replace(/[\u00a0\u202f]/g, ' ').replace(/[^\x00-\xff]/g, '');
  function creerPDF(st, id) {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
    const rose = [208, 19, 127], encre = [36, 33, 42], gris = [120, 116, 128], pale = [250, 244, 248];
    const v = k => st ? st[`${id}-${k}`] : undefined;
    const L = 15, R = 195;
    let y = 0;
    const police = (t, c = encre, g = false) => { pdf.setFont('helvetica', g ? 'bold' : 'normal'); pdf.setFontSize(t); pdf.setTextColor(...c); };
    const txt = (s, x, yy, o) => pdf.text(propre(s), x, yy, o);
    const saut = h => { if (y + h > 280) { pdf.addPage(); y = 16; } };
    const case_ = (x, yy, coche) => {
      pdf.setDrawColor(...encre); pdf.setLineWidth(.35); pdf.roundedRect(x, yy - 3.4, 4, 4, .8, .8);
      if (coche) { pdf.setDrawColor(...rose); pdf.setLineWidth(.7); pdf.line(x + .8, yy - 1.4, x + 1.8, yy - .2); pdf.line(x + 1.8, yy - .2, x + 3.4, yy - 2.8); }
    };
    const pastille = (x, yy, s) => {
      const stop = s === 'stop', w = stop ? 9 : 7;
      pdf.setFillColor(...(stop ? rose : [236, 246, 240])); pdf.setDrawColor(...(stop ? rose : [42, 157, 92])); pdf.setLineWidth(.25);
      pdf.roundedRect(x, yy - 3.3, w, 4.2, 2, 2, 'FD'); police(7.5, stop ? [255, 255, 255] : [29, 122, 74], true); txt(s, x + w / 2, yy - .2, { align: 'center' });
    };
    const ligne = (label, val, x, yy, x2) => {
      police(10, encre, true); txt(label, x, yy); const lx = x + pdf.getTextWidth(propre(label)) + 2;
      pdf.setDrawColor(170, 165, 175); pdf.setLineWidth(.25); pdf.line(lx, yy + .8, x2, yy + .8);
      if (val) { police(10, rose); const t = pdf.splitTextToSize(propre(val), x2 - lx - 1)[0]; txt(t, lx + 1, yy - .3); }
    };
    const bandeau = (n, t, droite) => {
      saut(16); pdf.setFillColor(...rose); pdf.roundedRect(L, y, R - L, 10, 2.5, 2.5, 'F');
      pdf.setFillColor(255, 255, 255); pdf.circle(L + 6, y + 5, 3.4, 'F'); police(10, rose, true); txt(String(n), L + 6, y + 6.4, { align: 'center' });
      police(12.5, [255, 255, 255], true); txt(t, L + 12, y + 6.8);
      if (droite) { police(9, [255, 255, 255], true); txt(droite, R - 4, y + 6.6, { align: 'right' }); }
      y += 16;
    };
    const boitePts = (yy, val) => { pdf.setDrawColor(...encre); pdf.setLineWidth(.35); pdf.roundedRect(R - 16, yy - 4, 16, 11, 2, 2); police(7, gris); txt('points', R - 8, yy + 10.5, { align: 'center' }); if (val !== undefined && val !== '') { police(12, rose, true); txt(String(val), R - 8, yy + 3.5, { align: 'center' }); } };
    const choix = (opts, nom, yy, x0 = L + 8, larg = 0) => {
      let x = x0;
      opts.forEach(([val, t, p]) => {
        police(10); const w = pdf.getTextWidth(propre(t)) + 7 + (p !== undefined ? 11 : 0);
        if (x + w > R - 20) { x = x0; yy += 6.5; }
        case_(x, yy, v(nom) === val); police(10); txt(t, x + 5.5, yy);
        if (p !== undefined) pastille(x + 6.5 + pdf.getTextWidth(propre(t)), yy, p === 'stop' ? 'stop' : p ? '+' + p : '0');
        x += larg || w + 5;
      });
      return yy;
    };
    const ptsDe = (q, cond = true) => { const x = v(q.id); if (!st || !x || !cond) return ''; const f = q.o.find(e => e[0] === x); return f ? (f[2] === 'stop' ? 'stop' : f[2]) : ''; };

    // ---- page 1 : en-tête
    pdf.setFillColor(...rose); pdf.roundedRect(L, 12, R - L, 22, 3, 3, 'F');
    police(9, [255, 225, 240], true); txt('FORMATION NUMÉRIQUE - U1 INFORMATIONS ET DONNÉES', L + 6, 19);
    police(19, [255, 255, 255], true); txt('Une info fiable ? Ma fiche d\'enquête', L + 6, 28.5);
    y = 44;
    ligne('Nom :', v('nom'), L, y, 118); ligne('Classe :', v('classe'), 122, y, 152);
    const d = v('date'); ligne('Date :', d ? d.split('-').reverse().join('/') : '', 156, y, R); y += 8;
    pdf.setFillColor(...pale); pdf.setDrawColor(235, 215, 228); pdf.roundedRect(L, y, R - L, 54, 3, 3, 'FD');
    police(12, encre, true); txt('Ce que je vérifie', L + 5, y + 8);
    ligne('Ma recherche :', v('recherche'), L + 5, y + 16, R - 5);
    ligne('Le nom du site :', v('site'), L + 5, y + 24, R - 5);
    ligne("L'info, en quelques mots :", v('info'), L + 5, y + 32, R - 5);
    police(10, encre, true); txt('Utile pour ma recherche ?', L + 5, y + 40.5);
    choix([['oui', 'oui'], ['non', 'non : je change de page']], 'utile', y + 40.5, L + 52);
    police(10, encre, true); txt("C'est :", L + 5, y + 48.5); choix([['fait', 'un fait'], ['avis', 'un avis']], 'nature', y + 48.5, L + 22);
    y += 62;

    // ---- étape 1
    bandeau(1, "J'observe la page", "jusqu'à 8 points");
    QS.forEach(q => {
      const champ = q.id === 'q1' || q.id === 'q3';
      saut(q.id === 'q4' ? 30 : 24);
      const y0 = y;
      if (q.n) { pdf.setFillColor(...encre); pdf.roundedRect(L, y - 3.6, 5, 5, 1, 1, 'F'); police(8.5, [255, 255, 255], true); txt(String(q.n), L + 2.5, y - .1, { align: 'center' }); }
      police(11, encre, true); txt(q.t, L + 8, y); y += 5;
      if (q.aide) { police(8.8, [29, 122, 74]); pdf.splitTextToSize(propre('-> ' + q.aide), R - L - 30).forEach(l => { pdf.text(l, L + 8, y); y += 4; }); }
      y += 2;
      if (q.id === 'q4') { y = choix(q.o.slice(0, 2), q.id, y, L + 8, 80); y += 6.5; y = choix(q.o.slice(2, 4), q.id, y, L + 8, 80); y += 6.5; y = choix(q.o.slice(4), q.id, y, L + 8, 80); }
      else if (q.id === 'q5b') { q.o.forEach(o => { choix([o], q.id, y); y += 6.5; }); y -= 6.5; }
      else y = choix(q.o, q.id, y);
      if (champ) { y += 7; ligne(q.id === 'q1' ? 'Je trouve :' : 'Date :', v(q.id + 't'), L + 8, y, R - 22); }
      if (q.id !== 'q5') boitePts(y0, q.id === 'q5' ? '' : (q.id === 'q5b' ? (() => { const a = ptsDe(QS[4]), b = ptsDe(q, v('q5') === 'oui'); return a === '' && b === '' ? '' : b === 'stop' ? 'stop' : (Number(a) || 0) + (Number(b) || 0); })() : ptsDe(q)));
      y += 8;
      if (q.id !== 'q5' && q.id !== 'q5b') { pdf.setDrawColor(225, 215, 222); pdf.setLineDashPattern([1, 1], 0); pdf.line(L, y - 3, R, y - 3); pdf.setLineDashPattern([], 0); }
    });
    const r = st ? calcul(st, id) : null;
    saut(14); police(11, encre, true); txt("Total de l'étape 1 (questions 1 à 5)", R - 30, y + 2, { align: 'right' });
    pdf.setDrawColor(...encre); pdf.setLineWidth(.5); pdf.roundedRect(R - 26, y - 4.5, 26, 10, 2, 2); police(11, encre, true); txt((r ? r.e1 : '') + ' / 8', R - 3, y + 2, { align: 'right' }); y += 14;

    // ---- étape 2
    bandeau(2, 'Je repère les pièges', '-2 par piège');
    police(9.5, [29, 122, 74]); txt('-> Coche seulement ce que tu vois vraiment sur la page.', L, y); y += 7;
    PIEGES.forEach((p, i) => { saut(8); case_(L, y, !!v('p' + i)); police(10); txt(pdf.splitTextToSize(propre(p), R - L - 22)[0], L + 6, y); pastille(R - 9, y, '-2'); y += 7; });
    saut(14); police(11, rose, true); txt('Pièges cochés x 2 =', R - 30, y + 2, { align: 'right' }); pdf.setDrawColor(...rose); pdf.roundedRect(R - 26, y - 4.5, 26, 10, 2, 2); txt(r ? '- ' + r.nbP * 2 : '-', R - 13, y + 2, { align: 'center' }); y += 14;

    // ---- étape 3
    bandeau(3, "Je vérifie ailleurs", "jusqu'à 8 points");
    police(10, encre, true); txt("Cherche la même info sur 2 sites d'autres auteurs.", L, y); y += 5;
    police(9, [29, 122, 74]); pdf.splitTextToSize("-> Tape les mots-clés de l'info. Une copie (même texte, même photo) ne compte pas : une phrase entre guillemets trouve les copies.", R - L).forEach(l => { txt(l, L, y); y += 4; });
    y += 3; saut(36);
    ['sa', 'sb'].forEach((k, i) => {
      const x = i ? 107 : L, w = 88, y0 = y;
      pdf.setDrawColor(...encre); pdf.setLineWidth(.3); pdf.roundedRect(x, y0, w, 34, 2.5, 2.5);
      police(11, encre, true); txt('Site ' + 'AB'[i], x + 4, y0 + 7);
      const p = st && v(k) ? SITE_O.find(o => o[0] === v(k))[2] : ''; pdf.roundedRect(x + w - 16, y0 + 2.5, 13, 8, 1.5, 1.5); if (p !== '') { police(11, rose, true); txt(String(p), x + w - 9.5, y0 + 8, { align: 'center' }); }
      ligne('Nom du site :', v(k + 'nom'), x + 4, y0 + 15, x + w - 4);
      SITE_O.forEach((o, j) => { case_(x + 4, y0 + 21 + j * 5.2, v(k) === o[0]); police(9.5); txt(o[1], x + 9.5, y0 + 21 + j * 5.2); pastille(x + w - 13, y0 + 21 + j * 5.2, o[2] === 'stop' ? 'stop' : o[2] ? '+' + o[2] : '0'); });
    });
    y += 42;

    // ---- étape 4
    bandeau(4, 'Je calcule mon score');
    saut(24);
    const cases = [['Étape 1', r ? r.e1 + ' / 8' : '/ 8'], ['Pièges', r ? '- ' + r.nbP * 2 : ''], ['Sites A + B', r ? r.ab + ' / 8' : '/ 8'], ['Total (0 au min.)', r ? r.tot + ' / 16' : '/ 16']];
    cases.forEach(([t, val], i) => {
      const x = L + i * 46; pdf.setDrawColor(...(i === 1 ? rose : encre)); pdf.setLineWidth(.4); pdf.roundedRect(x, y, 36, 14, 2, 2);
      police(11, encre, true); txt(val, x + 33, y + 6, { align: 'right' }); police(8.5, gris, true); txt(t, x + 3, y + 12);
      if (i < 3) { police(16, i === 0 ? rose : encre, true); txt(['-', '+', '='][i], x + 41, y + 9, { align: 'center' }); }
    });
    y += 22;
    saut(26); pdf.setDrawColor(...rose); pdf.setLineWidth(.35); pdf.roundedRect(L, y, R - L, 24, 2.5, 2.5);
    police(10.5, rose, true); txt('Garde-fous : vérifie-les avant de choisir ta lettre', L + 4, y + 6.5);
    police(9.5); txt("1. As-tu obtenu « stop » (question 5 ou étape 3) ?  Oui -> ta lettre est E, même avec beaucoup de points.", L + 4, y + 13);
    txt('2. Les sites A et B ont-ils 0 point tous les deux ?  Oui -> ta lettre ne peut pas dépasser D.', L + 4, y + 19.5);
    y += 30;
    saut(32); police(10.5, encre, true); txt('Entoure ta lettre finale.', L, y); police(9.5, gris); txt("Elle dit si tu as assez d'indices, pas si l'info est vraie.", L + 46, y); y += 4;
    const coul = { A: [22, 90, 55], B: [42, 157, 92], C: [222, 240, 229], D: [242, 169, 59], E: [208, 19, 127] };
    Object.entries(LETTRES).forEach(([l, [nom, conseil]], i) => {
      const x = L + i * 36, w = 34, choisie = r && !r.manque && r.L === l;
      pdf.setFillColor(...coul[l]); pdf.roundedRect(x, y, w, 10, 2, 2, 'F');
      police(13, l === 'C' ? encre : [255, 255, 255], true); txt(l, x + 5, y + 7); police(8, l === 'C' ? encre : [255, 255, 255], true); txt(['14 à 16', '11 à 13', '7 à 10', '3 à 6', '0 à 2'][i], x + w - 3, y + 6.8, { align: 'right' });
      police(9, encre, true); txt(nom, x + 1, y + 15); police(8, gris); pdf.splitTextToSize(propre(conseil), w - 1).forEach((t, j) => pdf.text(t, x + 1, y + 19 + j * 3.6));
      if (choisie) { pdf.setDrawColor(...rose); pdf.setLineWidth(1); pdf.roundedRect(x - 1.2, y - 1.2, w + 2.4, 27, 3, 3); }
    });
    y += 32;
    saut(30); pdf.setFillColor(...encre); pdf.roundedRect(L, y - 3.6, 5, 5, 1, 1, 'F'); police(8.5, [255, 255, 255], true); txt('6', L + 2.5, y - .1, { align: 'center' });
    police(11, encre, true); txt('Pourquoi cette lettre ? Cite un indice que tu as trouvé.', L + 8, y); y += 7;
    const pq = propre(v('pourquoi') || ''); police(10, rose);
    for (let k = 0; k < 2; k++) { pdf.setDrawColor(170, 165, 175); pdf.setLineWidth(.25); pdf.line(L, y + 1, R, y + 1); y += 7; }
    if (pq) { const ls = pdf.splitTextToSize(pq, R - L - 2).slice(0, 2); ls.forEach((t, k) => pdf.text(t, L + 1, y - 14 + k * 7)); }
    y += 3; saut(20);
    pdf.setFillColor(...encre); pdf.roundedRect(L, y - 3.6, 5, 5, 1, 1, 'F'); police(8.5, [255, 255, 255], true); txt('7', L + 2.5, y - .1, { align: 'center' });
    police(11, encre, true); txt('Que dois-je encore vérifier ? Coche.', L + 8, y); y += 7;
    ENCORE.forEach((t, i) => { const x = L + 8 + (i % 3) * 58, yy = y + Math.floor(i / 3) * 6.5; case_(x, yy, !!v('v' + i)); police(10); txt(t, x + 5.5, yy); });
    y += 16;
    saut(14); pdf.setFillColor(...pale); pdf.roundedRect(L, y, R - L, 11, 2, 2, 'F'); police(9, encre, true); txt('Bon à savoir.', L + 4, y + 6.8); police(8); txt("Une belle page n'est pas une preuve. Une page sans auteur n'est pas forcément fausse. Seuls les indices comptent.", L + 26, y + 6.8);

    const total = pdf.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      pdf.setPage(i); pdf.setDrawColor(...rose); pdf.setLineWidth(.4); pdf.line(L, 286, R, 286);
      police(7.5, gris); txt('Adapté de la fiche « Une info fiable ? » d\'eSCIENCES.be - CC BY-NC-SA 4.0 - Formation numérique', L, 290.5); txt(i + ' / ' + total, R, 290.5, { align: 'right' });
    }
    return pdf.output('blob');
  }
  window.RC_PDF = st => chargerPDF().then(() => creerPDF(st || null, 'fiche'));

  /* ---------- 07 Entraînements ---------- */
  const Q = [
    ['Safari, sur ton iPad, c’est…', ['Un moteur de recherche', 'Un navigateur', 'Un site web'], 1, 'Safari est un navigateur : l’application qui affiche les pages. Google ou Qwant sont des moteurs de recherche.'],
    ['Quelle recherche est la meilleure pour « Pourquoi les abeilles disparaissent-elles ? »', ['pourquoi est-ce que les abeilles disparaissent', 'abeilles disparition causes', 'abeilles'], 1, 'Deux à quatre mots importants suffisent. « abeilles » seul est trop vague.'],
    ['Comment chercher l’expression exacte « frelon asiatique » ?', ['frelon -asiatique', 'frelon OR asiatique', '"frelon asiatique"'], 2, 'Les guillemets cherchent les mots côte à côte, dans cet ordre.'],
    ['Un résultat marqué « Sponsorisé », c’est…', ['Le meilleur résultat', 'Une publicité', 'Un site officiel'], 1, 'Quelqu’un a payé pour apparaître en haut de la liste.'],
    ['Dans https://rtbf.be.actu-frelons.exemple/alerte, quel est le nom du site ?', ['rtbf', 'actu-frelons', 'alerte'], 1, 'Le nom du site est juste avant l’extension finale. « rtbf.be » au début est là pour tromper.'],
    ['Une adresse qui finit par .be ou .org prouve-t-elle que l’info est fiable ?', ['Oui', 'Non'], 1, 'N’importe qui peut acheter une adresse en .be, .org ou .com.'],
    ['« Partage vite avant que ce soit supprimé ! » C’est…', ['Une preuve que c’est vrai', 'Un piège : l’urgence', 'Une source'], 1, 'L’urgence et la peur poussent à partager sans réfléchir : −2.'],
    ['« Le frelon asiatique est l’insecte le plus horrible du monde. » C’est…', ['Un fait', 'Un avis'], 1, 'C’est ce que pense quelqu’un : ça se discute, ça ne se vérifie pas.'],
    ['Une IA te cite une étude. Que fais-tu ?', ['Je la recopie dans mon travail', 'Je cherche l’étude pour vérifier qu’elle existe et dit la même chose', 'Je fais confiance : l’IA sait tout'], 1, 'Une IA peut inventer des sources. Ouvre-les toujours.'],
    ['Deux sites ont exactement le même texte et la même photo. Combien de sources différentes ?', ['Deux', 'Une seule : c’est une copie'], 1, 'Une copie ne compte pas : cherche un site d’un autre auteur.'],
    ['Comment savoir d’où vient une photo douteuse ?', ['Je regarde le nombre de « j’aime »', 'Je fais une recherche d’image inversée', 'Je la partage pour demander'], 1, 'Google Lens ou TinEye montrent où et quand l’image est déjà apparue.'],
    ['Ta fiche donne la lettre A. Cela veut dire…', ['L’info est vraie à 100 %', 'J’ai trouvé assez d’indices pour l’utiliser', 'Le site est joli'], 1, 'La lettre mesure tes indices, pas la vérité absolue.']
  ];
  /* Entraînements : quelques questions à la fin de trois parties, corrigées aussitôt */
  [['rc-q-chercher', [0, 1, 2, 3, 4, 5]], ['rc-q-docs', [7, 8]], ['rc-q-verifier', [6, 9, 10, 11]]].forEach(([id, l]) => {
    const zone = $('#' + id), cle = 'fn-quiz-' + id, items = l.map(k => Q[k]).map(([t, o, c, e]) => ({ t, o, c, e }));
    if (!zone) return;
    let rep = {}; try { rep = JSON.parse(localStorage.getItem(cle)) || {}; } catch (e) { }
    const sauver = () => { try { localStorage.setItem(cle, JSON.stringify(rep)); } catch (e) { } };
    Formats.jouer(zone, {
      id, passeport: true, parfait: 'Parfait ! Tu es un vrai enquêteur du Web.', items, rep: () => rep,
      choisir(i, j) { rep[i] = j; sauver(); },
      noter(i, j) { window.Revoir && Revoir.noter(zone, id, i, { x: 'Rechercher et vérifier une info', ...items[i] }, j); },
      refaire() { rep = {}; sauver(); Melange.neuf(id); }
    });
  });
})();
