/* Maîtriser les e-mails : simulateur de boîte mail sur iPad (#mx-sim).
   Lire, écrire, répondre, transférer, ranger, signaler. Personnes et messages inventés ; rien n'est envoyé, tout reste sur l'appareil. */
(function () {
  'use strict';
  const sim = document.getElementById('mx-sim');
  if (!sim) return;
  const CLE = 'fn-boite-mail-sim';

  /* ---------- Données de départ ---------- */
  const BOITES = [['rec', 'Réception'], ['bro', 'Brouillons'], ['env', 'Envoyés'], ['arc', 'Archives'], ['ind', 'Indésirables'], ['cor', 'Corbeille']];
  const DOSSIERS = [['fra', 'Français'], ['sci', 'Sciences']];
  const MOI = 'toi@ecole.example';
  const CONTACTS = [['Mme Renard', 'mme.renard@ecole.example'], ['Secrétariat', 'secretariat@ecole.example'], ['Emma', 'emma@ecole.example'], ['Julien', 'julien@ecole.example'], ['Martin', 'martin@ecole.example'], ['Maman', 'maman@maison.example']];
  const FICHIERS = ['volcans.pdf', 'affiche.pdf', 'mon-chat.jpg'];
  const LEA = 'lea.dubois@ecole.example';
  /* id : [dossier, expéditeur, adresse, image ou couleur, quand, objet, texte, lu, pièce jointe, autres destinataires] */
  const BASE = {
    renard: ['rec', 'Mme Renard', 'mme.renard@ecole.example', '#8a4b9c', '08:12', 'Contrôle de français vendredi', ['Bonjour à tous,', 'Le contrôle sur le récit aura lieu vendredi, en première heure. Relisez vos notes et prenez votre livre.', 'Bon travail,', 'Mme Renard'], 0],
    martin: ['rec', 'Martin', 'martin@ecole.example', 'com-av-martin', '07:55', 'Images pour l’exposé volcans', ['Salut,', 'Voici les images pour notre exposé de sciences. Tu peux les garder avec le reste du cours ?', 'Merci !', 'Martin'], 0, 'volcans.pdf'],
    alerte: ['rec', 'Service sécurité', 'alerte@compte-verif.example', '#5c6270', '07:30', 'URGENT : ta boîte mail sera fermée', ['Cher utilisateur,', 'Votre compte sera fermé dans 24 heures. Répondez à ce message avec votre mot de passe pour le garder.', 'Le service sécurité'], 0],
    promo: ['rec', 'Promo Baskets', 'pub@promo-baskets.example', '#b4540a', 'Hier', '−70 % aujourd’hui seulement !', ['Dernière chance !', 'Toutes les baskets sont à −70 %. Offre valable jusqu’à minuit.'], 1],
    sortie: ['rec', 'Secrétariat', 'secretariat@ecole.example', '#1f6fae', 'Hier', 'Sortie au musée : autorisation', ['Bonjour,', 'L’autorisation pour la sortie au musée est en pièce jointe. Fais-la signer et rends-la à ton titulaire avant mardi.', 'Le secrétariat'], 0, 'autorisation.pdf'],
    equipe: ['rec', 'Emma', 'emma@ecole.example', 'com-av-emma', 'Hier', 'Notre affiche : qui apporte quoi ?', ['Salut l’équipe,', 'Il nous faut des ciseaux, de la colle et du papier. Dites à tout le monde ce que vous apportez.', 'Emma'], 1, '', ['julien@ecole.example', 'martin@ecole.example']],
    julien: ['rec', 'Julien', 'julien@ecole.example', 'com-av-julien', 'Lundi', 'Match de mercredi', ['Hello,', 'Le match commence à 14 h, finalement. Rendez-vous devant la salle à 13 h 30.', 'Julien'], 1],
    emma: ['cor', 'Emma', 'emma@ecole.example', 'com-av-emma', 'Lundi', 'Groupe de travail : samedi 10 h', ['Coucou,', 'On se retrouve samedi à 10 h à la bibliothèque pour terminer l’affiche. Tu apportes les marqueurs ?', 'Emma'], 1],
    livre: ['fra', 'Mme Renard', 'mme.renard@ecole.example', '#8a4b9c', '3 déc.', 'Liste des livres à choisir', ['Bonjour,', 'Voici la liste des livres. Choisissez-en un pour la rentrée.', 'Mme Renard'], 1, 'livres.pdf'],
    rep: ['env', 'Toi', MOI, '#0e7a62', '4 déc.', 'Re: Liste des livres à choisir', ['Bonjour Madame,', 'J’ai choisi le deuxième livre de la liste.', 'Bonne journée'], 1, '', ['mme.renard@ecole.example']],
    club: ['arc', 'Club d’échecs', 'club@echecs.example', '#3f5f8a', '20 nov.', 'Horaire du club', ['Bonjour,', 'Le club se réunit chaque jeudi à midi, dans le local 12.', 'À bientôt'], 1]
  };
  /* Messages envoyés pendant le jeu : f = type (neuf, rep, tous, tr), s = message d'origine */
  const envoi = f => Object.values(E.x).some(x => x.ok && f(x));
  const contient = (L, ...A) => A.every(a => L.includes(a));
  const MISSIONS = [
    { g: 'Rédiger', t: 'Écris un nouveau message à <strong>Léa Dubois</strong>. Son adresse : prenom.nom, puis l’arobase, puis ecole.example.', i: 'Touche le crayon. À côté de « À », touche +, puis écris lea.dubois@ecole.example, sans accent. Ajoute un objet, un message, puis envoie.', ok: () => envoi(x => x.f === 'neuf' && x.a.includes(LEA)) },
    { g: 'Rédiger', t: 'Envoie le fichier <strong>volcans.pdf</strong> à <strong>Mme Renard</strong>. <strong>Martin</strong> doit seulement être tenu au courant.', i: 'Mme Renard va dans « À » et Martin dans « Cc ». Le trombone sert à joindre le fichier.', ok: () => envoi(x => x.pj === 'volcans.pdf' && x.a.includes('mme.renard@ecole.example') && contient(x.cc, 'martin@ecole.example')) },
    { g: 'Rédiger', t: 'Invite <strong>Emma, Julien et Martin</strong> à ton anniversaire. Aucun ne doit voir l’adresse des autres.', i: 'Le champ qui cache les adresses est « Cci ». Place les trois dedans.', ok: () => envoi(x => contient(x.cci, 'emma@ecole.example', 'julien@ecole.example', 'martin@ecole.example')) },
    { g: 'Gérer', t: 'Ouvre l’e-mail de <strong>Mme Renard</strong>, puis remets-le en <strong>non lu</strong> pour ne pas l’oublier.', i: 'Il est dans Réception. Une fois ouvert, touche « Non lu » au-dessus du message.', ok: () => E.vuRenard && !E.m.renard.lu },
    { g: 'Gérer', t: 'Dans Réception, <strong>filtre</strong> la liste pour voir seulement les messages <strong>non lus</strong>.', i: 'Touche « Non lus » au-dessus de la liste.', ok: () => E.ici === 'rec' && E.filtre === 'nonlus' },
    { g: 'Gérer', t: 'Classe le message <strong>« Images pour l’exposé volcans »</strong> dans le dossier <strong>Sciences</strong>.', i: 'Ouvre-le, puis touche « Déplacer ». Tu peux aussi garder le doigt dessus et le glisser sur le dossier.', ok: () => E.m.martin.d === 'sci' },
    { g: 'Traiter', t: '<strong>Réponds</strong> à l’e-mail du <strong>secrétariat</strong> pour dire merci.', i: 'Ouvre « Sortie au musée », touche « Répondre », écris ton message, puis envoie.', ok: () => envoi(x => x.f === 'rep' && x.s === 'sortie') },
    { g: 'Traiter', t: 'Emma prépare une affiche avec l’équipe. Dis ce que tu apportes, pour que <strong>toute l’équipe</strong> le sache.', i: 'Ouvre « Notre affiche : qui apporte quoi ? », puis touche « Répondre à tous ». Tu ne le vois pas ? Remets le filtre sur « Tous ».', ok: () => envoi(x => x.f === 'tous' && x.s === 'equipe') },
    { g: 'Traiter', t: 'Fais suivre l’<strong>autorisation du musée</strong> à <strong>Maman</strong>, qui doit la signer.', i: 'Ouvre le message du secrétariat, touche « Transférer », puis choisis Maman dans « À ». Le fichier part avec le message.', ok: () => envoi(x => x.f === 'tr' && x.s === 'sortie' && x.a.includes('maman@maison.example')) },
    { g: 'Traiter', t: '<strong>Supprime</strong> la publicité pour des baskets.', i: 'Ouvre-la, puis touche « Supprimer ». Si tu ne la vois pas, remets le filtre sur « Tous ».', ok: () => E.m.promo.d === 'cor' },
    { g: 'Traiter', t: 'Un message d’Emma a été supprimé par erreur. <strong>Remets-le dans Réception</strong>.', i: 'Il est encore dans la Corbeille. Ouvre-le, puis touche « Déplacer ».', ok: () => E.m.emma.d === 'rec' },
    { g: 'Se protéger', t: 'Un e-mail veut te voler ton mot de passe. Trouve-le et signale-le comme <strong>indésirable</strong>.', i: 'Il est dans Réception. Il fait peur, il presse, et son adresse ne vient pas de l’école.', ok: () => E.m.alerte.d === 'ind' }
  ];

  /* ---------- État ---------- */
  let E, passe = [], indice = false, texte = '';
  const neuf = () => ({ ici: 'rec', vu: null, vuRenard: false, filtre: 'tous', faits: [], perso: [], suite: 1, x: {}, r: null, m: Object.fromEntries(Object.entries(BASE).map(([k, b]) => [k, { d: b[0], lu: !!b[7] }])) });
  try {
    E = JSON.parse(localStorage.getItem(CLE));
    if (!E || !E.m || !Array.isArray(E.faits) || !Array.isArray(E.perso) || !E.x || Object.keys(BASE).some(k => !E.m[k])) E = neuf();
  } catch (e) { E = neuf(); }
  const dossiers = () => DOSSIERS.concat(E.perso);
  const nomDe = id => (BOITES.concat(dossiers()).find(b => b[0] === id) || ['', ''])[1];
  if (!nomDe(E.ici)) E.ici = 'rec';
  /* Un message, reçu ou écrit : même forme pour les deux */
  const nomA = a => a === MOI ? 'Toi' : (CONTACTS.find(c => c[1] === a) || [a])[0], noms = L => L.map(nomA).join(', ');
  const msg = k => {
    const b = BASE[k], x = E.x[k];
    if (b) return { de: b[1], adr: b[2], img: b[3], q: b[4], obj: b[5], txt: b[6], pj: b[8] || '', a: b[0] === 'env' ? b[9] : [MOI].concat(b[9] || []), cc: [], cci: [] };
    return { de: 'Toi', adr: MOI, img: '#0e7a62', q: x.q, obj: x.obj || '(sans objet)', txt: x.txt.split(/\n+/).concat(x.cite || []), pj: x.pj, a: x.a, cc: x.cc, cci: x.cci };
  };
  const tousMsg = () => Object.keys(E.x).reverse().concat(Object.keys(BASE)).filter(k => E.m[k]);
  if (E.vu && !E.m[E.vu]) E.vu = null;
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(E)); } catch (e) { } };
  const ech = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norme = t => t.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").replace(/\s+/g, ' ');
  const nonLus = d => d === 'bro' ? tousMsg().filter(k => E.m[k].d === d).length : tousMsg().filter(k => E.m[k].d === d && !E.m[k].lu).length;
  const liste = () => tousMsg().filter(k => {
    const b = msg(k), m = E.m[k];
    if (m.d !== E.ici) return false;
    if (E.filtre === 'nonlus' && m.lu && k !== E.vu) return false;   // le message ouvert reste visible, même s'il vient d'être lu
    if (E.filtre === 'pj' && !b.pj) return false;
    return !texte || norme([b.de, noms(b.a), b.obj].concat(b.txt).join(' ')).includes(norme(texte));
  });

  /* ---------- Dessins ---------- */
  const trait = d => `<svg class="mx-t" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const D = {
    rec: trait('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.500 5.100 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.500-6.900A2 2 0 0 0 16.800 4H7.200a2 2 0 0 0-1.700 1.100z"/>'),
    env: trait('<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>'),
    arc: trait('<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),
    ind: trait('<circle cx="12" cy="12" r="10"/><path d="m4.900 4.900 14.200 14.200"/>'),
    cor: trait('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>'),
    bro: trait('<path d="M12 20h9"/><path d="M16.400 3.600a2.100 2.100 0 0 1 3 3L7.400 18.600 3 20l1.400-4.400z"/>'),
    ecrire: trait('<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.400 2.600a2.100 2.100 0 0 1 3 3L12.400 14.600 8 16l1.400-4.400z"/>'),
    rep: trait('<path d="M9 17 4 12l5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>'),
    tous: trait('<path d="m7 17-5-5 5-5M12 17l-5-5 5-5"/><path d="M22 18v-2a4 4 0 0 0-4-4H7"/>'),
    tr: trait('<path d="m15 17 5-5-5-5"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>'),
    croix: trait('<path d="M18 6 6 18M6 6l12 12"/>'),
    dos: trait('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.900a2 2 0 0 1-1.690-.900L9.600 3.900A2 2 0 0 0 7.930 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'),
    plus: trait('<path d="M12 5v14M5 12h14"/>'),
    depl: trait('<path d="M2 9V5a2 2 0 0 1 2-2h3.900a2 2 0 0 1 1.690.900l.810 1.200a2 2 0 0 0 1.670.900H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"/><path d="M2 13h10M9 16l3-3-3-3"/>'),
    ferme: trait('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    ouvert: trait('<path d="M22 10v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10l10-8z"/><path d="m22 10-10 6L2 10"/>'),
    pj: trait('<path d="m21 12-8.600 8.600a5.500 5.500 0 0 1-7.800-7.800L13.200 4a3.700 3.700 0 0 1 5.200 5.200l-8.600 8.600a1.800 1.800 0 0 1-2.600-2.600l8-7.900"/>'),
    loupe: trait('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
    retour: trait('<path d="m15 18-6-6 6-6"/>'),
    annuler: trait('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.500a5.500 5.500 0 0 1 0 11H11"/>'),
    coche: trait('<path d="m5 12.500 4.500 4.500L19 7.500"/>')
  };
  const icone = d => D[d] || D.dos;
  const pastille = (nom, img) => img[0] === '#' ? `<span class="mx-tete" style="background:${img}" aria-hidden="true">${ech(nom.replace(/^Mme /, '')[0].toUpperCase())}</span>` : `<img class="mx-tete" src="../assets/img/${img}.webp" alt="">`;
  const tete = k => { const b = msg(k); return pastille(b.de, b.img); };

  /* ---------- Structure ---------- */
  sim.innerHTML = `<div class="mx-tableau"><div class="mx-mission"></div><p class="mx-etat" role="status"></p></div>
<div class="mx-ipad"><div class="mx-fen">
<nav class="mx-boites" aria-label="Boîtes et dossiers"></nav>
<div class="mx-liste"><div class="mx-haut"><strong class="mx-titre"></strong><button type="button" class="mx-ann" data-mx="annuler" data-f="annuler" aria-label="Annuler la dernière action">${D.annuler}</button><button type="button" class="mx-ann" data-mx="ecrire" data-f="ecrire" aria-label="Nouveau message">${D.ecrire}</button></div>
<label class="mx-cherche">${D.loupe}<span class="sr">Rechercher dans ce dossier</span><input type="search" placeholder="Rechercher" autocomplete="off" autocapitalize="none" spellcheck="false"></label>
<div class="mx-filtres" role="group" aria-label="Filtrer les messages"></div><ul class="mx-mails"></ul></div>
<article class="mx-lecture" aria-label="Message ouvert"></article></div></div>
<div class="mx-bas"><button type="button" class="btn ghost" data-mx="zero">Réinitialiser</button></div>
<dialog class="mx-dlg"></dialog>`;
  const $ = s => sim.querySelector(s);
  const dlg = $('.mx-dlg'), etat = $('.mx-etat'), champ = $('.mx-cherche input');
  const petit = () => matchMedia('(max-width: 640px)').matches;

  function peindreListe() {
    const L = liste();
    $('.mx-mails').innerHTML = L.map(k => {
      const b = msg(k), m = E.m[k], qui = m.d === 'bro' || b.de === 'Toi' ? 'À : ' + (noms(b.a.concat(b.cc, b.cci)) || '…') : b.de;
      return `<li class="mx-el${m.lu ? '' : ' neuf'}" data-el="${k}"><span class="mx-g mx-g1" aria-hidden="true">${m.lu ? D.ferme + 'Non lu' : D.ouvert + 'Lu'}</span><span class="mx-g mx-g2" aria-hidden="true">Supprimer${D.cor}</span><button type="button" class="mx-mail" data-lit="${k}" data-f="m-${k}"${k === E.vu && !E.r ? ' aria-current="true"' : ''}><i class="mx-point">${m.lu ? '' : '<span class="sr">Non lu.</span>'}</i>${tete(k)}<span class="mx-txt"><span class="mx-l1"><b>${ech(qui)}</b><small>${b.pj ? D.pj + '<span class="sr">Pièce jointe.</span>' : ''}${b.q}</small></span><span class="mx-obj">${ech(b.obj)}</span><span class="mx-ext">${ech(b.txt[1] || b.txt[0] || '')}</span></span></button></li>`;
    }).join('') || `<li class="mx-vide">${texte || E.filtre !== 'tous' ? 'Aucun message ne correspond.' : 'Ce dossier est vide.'}</li>`;
  }
  function peindre() {
    const a = document.activeElement, f = a && sim.contains(a) && a.dataset.f;
    const n = MISSIONS.findIndex((_, i) => !E.faits.includes(i));
    $('.mx-mission').innerHTML = `<ol class="mx-points" aria-label="Missions réussies : ${E.faits.length} sur ${MISSIONS.length}">${MISSIONS.map((_, i) => `<li class="${E.faits.includes(i) ? 'fait' : i === n ? 'ici' : ''}">${E.faits.includes(i) ? D.coche : i + 1}</li>`).join('')}</ol>` +
      (n < 0 ? '<p><strong>Bravo, les douze missions sont réussies !</strong> Continue librement : range toute la boîte à ta façon.</p>'
        : `<p><strong class="mx-num">Mission ${n + 1} · ${MISSIONS[n].g}</strong> ${MISSIONS[n].t}${indice ? `<span class="mx-indice">${MISSIONS[n].i}</span>` : ''}</p>${indice ? '' : '<button type="button" class="btn ghost" data-mx="indice">Un indice</button>'}`);
    const boite = ([id, nom]) => `<li><button type="button" class="mx-boite" data-boite="${id}" data-cible="${id}" data-f="b-${id}"${id === E.ici ? ' aria-current="location"' : ''}>${icone(id)}<span>${ech(nom)}</span>${nonLus(id) ? `<em>${nonLus(id)}<span class="sr">${id === 'bro' ? ' à terminer' : ' non lus'}</span></em>` : ''}</button></li>`;
    $('.mx-boites').innerHTML = `<p class="mx-nom">Mail</p><ul>${BOITES.map(boite).join('')}</ul><p class="mx-sous">Mes dossiers</p><ul>${dossiers().map(boite).join('')}</ul><button type="button" class="mx-boite mx-creer" data-mx="creer" data-f="creer">${D.plus}<span>Nouveau dossier</span></button>`;
    $('.mx-titre').textContent = nomDe(E.ici);
    $('[data-mx="annuler"]').disabled = !passe.length;
    $('.mx-filtres').innerHTML = [['tous', 'Tous'], ['nonlus', 'Non lus'], ['pj', 'Avec fichier']].map(([k, l]) => `<button type="button" data-filtre="${k}" data-f="f-${k}" aria-pressed="${E.filtre === k}">${l}</button>`).join('');
    peindreListe();
    const k = E.vu, m = k && E.m[k];
    sim.classList.toggle('lit', !!(k || E.r));
    const b = k && msg(k);
    $('.mx-lecture').innerHTML = E.r ? redaction() : !k ? `<div class="mx-rien">${D.ferme}<p>Touche un message pour le lire, ou le crayon pour en écrire un.</p></div>` :
      `<div class="mx-outils"><button type="button" class="mx-retour" data-mx="fermer" data-f="fermer">${D.retour}<span>Messages</span></button>${[['supprimer', 'cor', 'Supprimer', m.d === 'cor'], ['archiver', 'arc', 'Archiver', m.d === 'arc'], ['deplacer', 'depl', 'Déplacer'], ['lu', m.lu ? 'ferme' : 'ouvert', m.lu ? 'Non lu' : 'Lu'], ['indesirable', 'ind', 'Indésirable', m.d === 'ind' || m.d === 'env']].map(([a, i, l, non]) => `<button type="button" data-act="${a}" data-f="o-${a}"${non ? ' disabled' : ''}>${D[i]}<span>${l}</span></button>`).join('')}</div>
<div class="mx-corps"><h4>${ech(b.obj)}</h4><div class="mx-de">${tete(k)}<p><b>${ech(b.de)}</b><span>${ech(b.adr)}</span><span>À : ${ech(noms(b.a)) || '…'}</span>${b.cc.length ? `<span>Cc : ${ech(noms(b.cc))}</span>` : ''}${b.cci.length ? `<span>Cci : ${ech(noms(b.cci))}</span>` : ''}</p><small>${b.q}</small></div>${b.txt.map(p => `<p>${ech(p)}</p>`).join('')}${b.pj ? `<p class="mx-pj">${D.pj}${b.pj}</p>` : ''}</div>
<div class="mx-outils mx-rep">${[['rep', 'Répondre'], ['tous', 'Répondre à tous'], ['tr', 'Transférer']].map(([a, l]) => `<button type="button" data-rep="${a}" data-f="o-${a}"${a === 'tous' && b.a.length + b.cc.length < 2 || a !== 'tr' && b.de === 'Toi' ? ' disabled' : ''}>${D[a]}<span>${l}</span></button>`).join('')}</div>`;
    if (f) { const b = sim.querySelector(`[data-f="${f}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); }
  }
  const TITRES = { neuf: 'Nouveau message', rep: 'Répondre', tous: 'Répondre à tous', tr: 'Transférer' };
  function redaction() {
    const r = E.r, champR = (c, l) => `<div class="mx-champ"><span>${l} :</span><div class="mx-puces">${r[c].map(a => `<button type="button" class="mx-puce" data-ote="${ech(a)}" data-c="${c}" aria-label="Retirer ${ech(nomA(a))} du champ ${l}">${ech(nomA(a))}${D.croix}</button>`).join('')}</div><button type="button" class="mx-plus" data-plus="${c}" data-f="p-${c}" aria-label="Ajouter une personne dans ${l}">${D.plus}</button></div>`;
    return `<div class="mx-rhaut"><button type="button" class="mx-ann" data-mx="ranger" data-f="ranger" aria-label="Fermer et garder dans Brouillons">${D.croix}</button><strong>${TITRES[r.f]}</strong><button type="button" class="mx-envoi" data-mx="envoyer" data-f="envoyer">${D.env}Envoyer</button></div>
<div class="mx-form"><div class="mx-champ"><span>De :</span><div>${MOI}</div></div>${champR('a', 'À')}${champR('cc', 'Cc')}${champR('cci', 'Cci')}
<label class="mx-champ"><span>Objet :</span><input type="text" data-r="obj" data-f="r-obj" maxlength="80" autocomplete="off" value="${ech(r.obj)}"></label>
<div class="mx-champ"><span>Fichier :</span><div class="mx-puces">${r.pj ? `<button type="button" class="mx-puce" data-mx="sanspj" aria-label="Retirer le fichier ${r.pj}">${r.pj}${D.croix}</button>` : ''}</div><button type="button" class="mx-plus" data-mx="joindre" data-f="joindre" aria-label="Joindre un fichier">${D.pj}</button></div>
<textarea data-r="txt" data-f="r-txt" maxlength="600" aria-label="Corps du message" placeholder="Écris ton message ici. Commence par saluer, termine par ton prénom.">${ech(r.txt)}</textarea>${r.cite ? `<div class="mx-cite">${r.cite.map(p => `<p>${ech(p)}</p>`).join('')}</div>` : ''}</div>`;
  }
  const dire = t => { etat.textContent = t; };
  /* Après chaque action : vérifie les missions, enregistre, redessine */
  function apres(t) {
    const avant = E.faits.length;
    MISSIONS.forEach((m, i) => { if (!E.faits.includes(i) && m.ok()) E.faits.push(i); });
    const mieux = E.faits.length > avant;
    if (mieux) { indice = false; t += E.faits.length === MISSIONS.length ? ' Toutes les missions sont réussies !' : ' Mission réussie !'; }
    etat.classList.toggle('ok', mieux);
    garder(); peindre(); dire(t);
  }
  const refus = t => { etat.classList.remove('ok'); dire(t); };
  const photo = () => { passe.push(JSON.stringify([E.m, E.ici, E.vu, E.x])); if (passe.length > 20) passe.shift(); };

  /* ---------- Actions ---------- */
  const vide = r => !r.a.length && !r.cc.length && !r.cci.length && !r.pj && !r.txt.trim() && (r.f !== 'neuf' || !r.obj.trim());
  const heure = () => new Date().toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' });
  /* Quitter un message commencé : il part dans Brouillons s'il contient quelque chose */
  function ranger() {
    const r = E.r; E.r = null; if (!r || vide(r)) return '';
    const k = r.id || 'x' + E.suite++; r.id = k; r.q = heure(); E.x[k] = r; E.m[k] = { d: 'bro', lu: true };
    return 'Ton message est gardé dans Brouillons. ';
  }
  function ecrire(f, k) {
    const t = ranger(), b = k && msg(k), r = { f, s: k || '', a: [], cc: [], cci: [], obj: '', txt: '', pj: '' };
    if (b) {
      if (f !== 'tr') r.a = [b.adr].concat(f === 'tous' ? b.a.filter(a => a !== MOI) : []);
      if (f === 'tous') r.cc = b.cc.slice(); else if (f === 'tr') r.pj = b.pj;
      r.obj = (f === 'tr' ? 'Fwd: ' : 'Re: ') + b.obj.replace(/^((Re|Fwd): )+/, ''); r.cite = [`Message de ${b.de} :`].concat(b.txt);
    }
    E.r = r; apres(t + { neuf: 'Complète les champs de haut en bas.', rep: `Ta réponse partira seulement à ${b && b.de}.`, tous: 'Ta réponse partira à toute l’équipe : regarde le champ « À ».', tr: 'Choisis la nouvelle personne dans « À ».' }[f]); montrer();
  }
  function envoyer(sur) {
    const r = E.r, tout = r.a.concat(r.cc, r.cci), faux = tout.some(a => /compte-verif|promo-baskets/.test(a));
    if (!tout.length) return refus('Il manque un destinataire : ajoute une personne dans « À », « Cc » ou « Cci ».');
    if (faux) return refus('Attention, ne réponds jamais à ce genre de message : tu montrerais que ton adresse existe. Supprime-le ou signale-le.');
    if (!r.txt.trim() && r.f !== 'tr') return refus('Ton message est vide : écris au moins une phrase.');
    const oubli = !r.obj.trim() ? 'Ton message n’a pas d’objet. La personne ne saura pas de quoi tu parles.' : !r.pj && /joint|joins|ci-joint/i.test(r.txt) ? 'Tu parles d’un fichier joint, mais il n’y en a pas.' : r.pj && r.f === 'neuf' && !r.txt.trim() ? 'Explique ce que contient ton fichier.' : '';
    if (oubli && !sur) return fenetre(`<h4>Vérifie avant d’envoyer</h4><p>${oubli}</p><div class="mx-btns"><button type="button" class="btn ghost" data-mx="quandmeme">Envoyer quand même</button><button type="button" class="btn" data-mx="non">Corriger</button></div>`);
    photo(); const k = r.id || 'x' + E.suite++; E.r = null; E.vu = null;
    delete E.x[k]; Object.assign(r, { id: k, ok: true, q: heure() }); E.x[k] = r; E.m[k] = { d: 'env', lu: true };
    apres(`Message envoyé à ${noms(tout)}. Tu le retrouves dans Envoyés.`);
  }
  const montrer = () => { if (petit()) window.scrollTo({ top: etat.getBoundingClientRect().top + scrollY - 76, behavior: 'instant' }); };
  function lire(k) {
    const garde = ranger();
    if (E.m[k].d === 'bro') { E.r = E.x[k]; E.vu = null; apres(garde + 'Tu peux continuer ton brouillon.'); return montrer(); }
    if (k === 'renard') E.vuRenard = true;
    const neuf = !E.m[k].lu; if (neuf) photo();
    E.vu = k; E.m[k].lu = true; apres(garde + (neuf ? 'Message ouvert : il est maintenant lu.' : 'Message ouvert.'));
    montrer();
  }
  function marquer(k) { photo(); E.m[k].lu = !E.m[k].lu; apres(E.m[k].lu ? 'Le message est marqué comme lu.' : 'Le message est marqué comme non lu : le point bleu est revenu.'); }
  function deplacer(k, d) {
    if (E.m[k].d === d) return refus(d === 'cor' ? 'Ce message est déjà dans la Corbeille. Une vraie messagerie l’effacera plus tard, pour toujours.' : `Ce message est déjà dans ${nomDe(d)}.`);
    if (d === 'bro') return refus('Le dossier Brouillons garde seulement les messages que tu n’as pas encore envoyés.');
    if (E.m[k].d === 'bro' && d !== 'cor') return refus('Un brouillon n’est pas encore parti : termine-le ou supprime-le.');
    if (d === 'env') return refus('Le dossier Envoyés garde seulement les messages que tu as envoyés.');
    photo(); if (E.r && E.r.id === k) E.r = null; E.m[k].d = d; if (E.vu === k) E.vu = null;
    apres(d === 'cor' ? 'Le message est dans la Corbeille. Tu peux encore le récupérer.' : d === 'arc' ? 'Le message est gardé dans Archives.' : d === 'ind' ? 'Le message est signalé et rangé dans Indésirables.' : `Le message est rangé dans ${nomDe(d)}.`);
  }
  function annuler() { if (!passe.length) return; [E.m, E.ici, E.vu, E.x] = JSON.parse(passe.pop()); E.r = null; if (!nomDe(E.ici)) E.ici = 'rec'; apres('La dernière action est annulée.'); }

  /* ---------- Fenêtres ---------- */
  let ignorer = 0;   // un glisser ne compte pas aussi comme un toucher
  function fenetre(h) { dlg.innerHTML = h; if (!dlg.open) dlg.showModal(); }
  const fermer = () => dlg.close();
  function choisir(k) {
    fenetre(`<h4>Déplacer vers…</h4><p>${ech(msg(k).obj)}</p><div class="mx-choix">${BOITES.filter(b => b[0] !== 'env' && b[0] !== 'bro').concat(dossiers()).map(([id, nom]) => `<button type="button" data-vers="${id}" data-k="${k}"${E.m[k].d === id ? ' disabled' : ''}>${icone(id)}<span>${ech(nom)}</span>${E.m[k].d === id ? '<small>ici</small>' : ''}</button>`).join('')}</div><button type="button" class="btn ghost" data-mx="non">Annuler</button>`);
  }
  function creer() {
    fenetre('<form><h4>Nouveau dossier</h4><label>Nom du dossier<input type="text" maxlength="24" autocomplete="off" autocapitalize="sentences" spellcheck="false"></label><p class="mx-err" role="alert"></p><div class="mx-btns"><button type="button" class="btn ghost" data-mx="non">Annuler</button><button type="submit" class="btn">Créer</button></div></form>');
    const c = dlg.querySelector('input'); c.focus();
    dlg.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      const nom = c.value.trim().replace(/\s+/g, ' ');
      const err = !nom ? 'Écris un nom.' : BOITES.concat(dossiers()).some(b => norme(b[1]) === norme(nom)) ? 'Ce nom existe déjà.' : E.perso.length >= 4 ? 'Quatre nouveaux dossiers suffisent pour ce simulateur.' : '';
      if (err) { dlg.querySelector('.mx-err').textContent = err; c.focus(); return; }
      E.perso.push(['x' + E.suite++, nom]); fermer(); apres(`Le dossier ${nom} est créé.`);
    });
  }
  const NOMCH = { a: 'À', cc: 'Cc', cci: 'Cci' };
  function mettre(a, c) { ['a', 'cc', 'cci'].forEach(x => { E.r[x] = E.r[x].filter(y => y !== a); }); if (E.r[c].length < 8) E.r[c].push(a); garder(); peindre(); etat.classList.remove('ok'); dire(`${nomA(a)} est dans le champ ${NOMCH[c]}.`); }
  function personnes(c) {
    fenetre(`<form novalidate><h4>Qui veux-tu mettre dans « ${NOMCH[c]} » ?</h4><div class="mx-choix mx-gens">${CONTACTS.map(([n, a]) => `<button type="button" data-a="${a}" data-c="${c}" aria-pressed="${E.r[c].includes(a)}"><span>${n}<small>${a}</small></span>${D.coche}</button>`).join('')}</div><label>Une autre adresse<input type="email" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="prenom.nom@ecole.example" maxlength="60"></label><p class="mx-err" role="alert"></p><div class="mx-btns"><button type="submit" class="btn">OK</button></div></form>`);
    const ch = dlg.querySelector('input');
    dlg.querySelector('form').addEventListener('submit', e => {
      e.preventDefault(); const a = ch.value.trim().toLowerCase(), [u, dom] = a.split('@');
      if (!a) return fermer();
      const err = /\s/.test(a) ? 'Une adresse ne contient pas d’espace.' : !a.includes('@') ? 'Il manque l’arobase @.' : a.split('@').length > 2 ? 'Il faut une seule arobase.' : /[^a-z0-9._@-]/.test(a) ? 'Une adresse s’écrit sans accent ni signe spécial.' : !u ? 'Il manque le nom avant l’arobase.' : !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(dom) ? 'La fin de l’adresse n’est pas complète. Exemple : ecole.example' : /^\.|\.$|\.\./.test(u) ? 'Vérifie les points dans l’adresse.' : '';
      if (err) { dlg.querySelector('.mx-err').textContent = err; ch.focus(); return; }
      fermer(); mettre(a, c);
    });
  }
  const joindre = () => fenetre(`<h4>Joindre un fichier</h4><div class="mx-choix">${FICHIERS.map(f => `<button type="button" data-fic="${f}">${D.pj}<span>${f}</span></button>`).join('')}</div><button type="button" class="btn ghost" data-mx="non">Annuler</button>`);
  dlg.addEventListener('click', e => {
    if (e.target === dlg) return fermer();
    const p = e.target.closest('[data-a]'), fic = e.target.closest('[data-fic]');
    if (p) {
      const { a, c } = p.dataset, y = E.r[c].includes(a);
      if (y) { E.r[c] = E.r[c].filter(z => z !== a); garder(); peindre(); } else mettre(a, c);
      return p.setAttribute('aria-pressed', String(!y));
    }
    if (fic) { E.r.pj = fic.dataset.fic; garder(); peindre(); fermer(); return refus(`${E.r.pj} est joint au message.`); }
    if (e.target.closest('[data-mx="quandmeme"]')) { fermer(); return envoyer(true); }
    const v = e.target.closest('[data-vers]');
    if (v) { fermer(); return deplacer(v.dataset.k, v.dataset.vers); }
    if (e.target.closest('[data-mx="non"]')) fermer();
  });

  /* ---------- Toucher, cliquer, chercher ---------- */
  sim.addEventListener('click', e => {
    if (dlg.contains(e.target)) return;
    if (Date.now() < ignorer) { e.preventDefault(); return; }
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.lit) return lire(d.lit);
    if (d.boite) { const garde = ranger(); E.ici = d.boite; E.vu = null; texte = champ.value = ''; return apres(garde + `Dossier ${nomDe(E.ici)} ouvert.`); }
    if (d.filtre) { E.filtre = d.filtre; return apres({ tous: 'Tous les messages sont affichés.', nonlus: 'Seuls les messages non lus sont affichés. Les autres sont toujours là.', pj: 'Seuls les messages avec un fichier joint sont affichés.' }[E.filtre]); }
    if (d.act === 'supprimer') return deplacer(E.vu, 'cor');
    if (d.act === 'archiver') return deplacer(E.vu, 'arc');
    if (d.act === 'indesirable') return deplacer(E.vu, 'ind');
    if (d.act === 'deplacer') return choisir(E.vu);
    if (d.act === 'lu') return marquer(E.vu);
    if (d.rep) return ecrire(d.rep, E.vu);
    if (d.plus) return personnes(d.plus);
    if (d.ote) { E.r[d.c] = E.r[d.c].filter(a => a !== d.ote); garder(); return peindre(); }
    if (d.mx === 'ecrire') return ecrire('neuf');
    if (d.mx === 'envoyer') return envoyer();
    if (d.mx === 'joindre') return joindre();
    if (d.mx === 'sanspj') { E.r.pj = ''; garder(); return peindre(); }
    if (d.mx === 'ranger') return apres(ranger() || 'Message fermé.');
    if (d.mx === 'fermer') { E.vu = null; garder(); return peindre(); }
    if (d.mx === 'indice') { indice = true; return peindre(); }
    if (d.mx === 'creer') return creer();
    if (d.mx === 'annuler') return annuler();
    if (d.mx === 'zero' && confirm('Remettre les messages et les missions comme au début ? Cette action est définitive.')) { E = neuf(); passe = []; indice = false; texte = champ.value = ''; etat.classList.remove('ok'); garder(); peindre(); dire('Tout est remis comme au début.'); }
  });
  $('.mx-lecture').addEventListener('input', e => { const c = e.target.dataset.r; if (c && E.r) { E.r[c] = e.target.value; garder(); } });
  champ.addEventListener('input', () => { texte = champ.value; peindreListe(); });

  /* ---------- Gestes : balayer un message (doigt), ou le glisser sur un dossier (souris, ou appui prolongé au doigt) ---------- */
  let g = null;
  const viser = (x, y) => { const c = document.elementFromPoint(x, y), z = c && c.closest('#mx-sim [data-cible]'); return z && z.dataset.cible !== E.m[g.id].d ? z : null; };
  function fin() {
    if (!g) return;
    clearTimeout(g.min); if (g.fantome) g.fantome.remove();
    g.el.classList.remove('pris', 'leve', 'droite', 'gauche'); g.el.style.removeProperty('--dx'); sim.classList.remove('glisse');
    sim.querySelectorAll('.vise').forEach(v => v.classList.remove('vise')); g = null;
  }
  sim.addEventListener('pointerdown', e => {
    const el = e.target.closest('[data-el]');
    if (!el || e.button || !e.isPrimary) return;
    fin();
    const souris = e.pointerType === 'mouse';
    g = { id: el.dataset.el, el, x: e.clientX, y: e.clientY, pret: souris, pid: e.pointerId, dx: 0 };
    if (!souris) g.min = setTimeout(() => { if (g && !g.balaie) { g.pret = true; g.el.classList.add('leve'); } }, 380);
  });
  document.addEventListener('pointermove', e => {
    if (!g || e.pointerId !== g.pid) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y, loin = Math.hypot(dx, dy);
    if (!g.pret) {
      if (!g.balaie) { if (loin < 10) return; if (Math.abs(dx) < Math.abs(dy) * 1.3) return fin(); g.balaie = true; clearTimeout(g.min); }
      g.dx = Math.max(-150, Math.min(150, dx)); g.el.style.setProperty('--dx', g.dx + 'px');
      g.el.classList.toggle('droite', g.dx > 0); g.el.classList.toggle('gauche', g.dx < 0); return;
    }
    if (!g.fantome) {
      if (loin < 7) return;
      g.fantome = document.createElement('div'); g.fantome.className = 'mx-fantome';
      g.fantome.innerHTML = D.ferme + `<span>${ech(msg(g.id).obj)}</span>`;
      sim.append(g.fantome); g.el.classList.add('pris'); sim.classList.add('glisse');
    }
    g.fantome.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    const z = viser(e.clientX, e.clientY);
    if (z !== g.z) { if (g.z) g.z.classList.remove('vise'); if (z) z.classList.add('vise'); g.z = z; }
    if (e.clientY < 90) window.scrollBy({ top: -12, behavior: 'instant' }); else if (e.clientY > innerHeight - 50) window.scrollBy({ top: 12, behavior: 'instant' });
  });
  document.addEventListener('pointerup', e => {
    if (!g || e.pointerId !== g.pid) return;
    const { id, fantome, balaie, dx } = g, z = fantome && viser(e.clientX, e.clientY), vers = z && z.dataset.cible;
    fin();
    if (fantome || balaie) ignorer = Date.now() + 400;
    if (balaie) { if (dx > 80) { if (E.m[id].d !== 'bro') marquer(id); } else if (dx < -80) deplacer(id, 'cor'); return; }
    if (fantome) { if (vers) deplacer(id, vers); else refus('Dépose le message sur un dossier.'); }
  });
  document.addEventListener('pointercancel', fin);
  sim.addEventListener('touchmove', e => { if (g && (g.pret || g.balaie)) e.preventDefault(); }, { passive: false });
  sim.addEventListener('dragstart', e => e.preventDefault());
  sim.addEventListener('contextmenu', e => { if (e.target.closest('[data-el]')) e.preventDefault(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fin(); });

  peindre();
  dire('Touche un message pour l’ouvrir, ou le crayon pour en écrire un.');
})();
