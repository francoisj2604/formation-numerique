/* Évaluation par ÉTAPES, dans des formats variés (evaluations.js : une page qui a « etapes » passe ici).
   Une étape = un écran ; elle vaut un ou plusieurs points. Aucune correction pendant l'essai : tout est jugé quand l'étape est validée.
   Étape : { f format, t consigne, …données, pts: [[n° de notion, question, [bonne réponse, autres…], explication], …] }
     pts sert au bilan par notion et à « Mes erreurs à revoir » (la question y redevient un choix multiple).
   Formats :
     qcm         la question et ses réponses sont lues dans pts[0]
     ecrire      bon: [réponses acceptées]                    label: 'Ta réponse'
     cocher      o: [[texte, juste ?], …]                     2 points : tout ce qui aide est coché ; rien de faux n'est coché
     trous       texte avec ___ ; mots: [bons mots dans l'ordre], pieges: […] ; par: [[numéros des trous du point 1], …]
     classer     boites: […], cartes: [[texte, n° de boîte], …] ; par: [[numéros des cartes du point 1], …]
     ordre       o: [étapes dans le bon ordre] ; par: [[numéros des étapes du point 1], …] (juste = à la bonne place)
     placer      étiquettes à poser. cartes: [[texte, n° de cible], …] ; par ; cibles = img + points: [[x %, y % (, x et y de la pièce visée, reliée par un trait)], …] (repères sur une photo),
                 ou cibles: ['cx:hdmi', …] (prises dessinées dans la page), ou cibles: ['app:pages|Pages', …] (icônes d'apps)
     bits        nombre: 37, à écrire avec 8 lampes
     reperer     avec, messages: [[texte, piège ?], …]        2 points : tous les pièges touchés ; aucun message normal touché
     Simulateurs (attendu: [textes] sert à la fiche de relecture) :
     messagerie  4 points      fichiers    juge: f => [vrai/faux, …]      stockage   2 points (assez de place ; juste ce qu'il faut)
     exporter    1 point par destinataire                                 enquete    2 points (la cause ; les tests utiles)
     rediger     un message à composer. app, titre, contacts: [noms], champs: [{ l, c: [n° des contacts attendus] } ou { l, o: [bon choix, autres…] }, …] ; par: [[n° des champs du point 1], …]
     boite       une boîte mail à traiter. actions: […], mails: [{ de, adr, a, objet, corps, r: n° de l'action }, …] ; par: [[n° des mails du point 1], …]
     moderer     un geste par publication. app, titre, regles, actions: […], posts: [[qui, texte, n° de l'action], …] ; par
     reglages    2 points (tout ce qu'il faut changer ; rien d'autre). titre, lignes: [[nom, détail, départ, attendu, [choix] ou rien pour un interrupteur], …]
     styler      une page à mettre en forme. app, titre, styles: [noms], lignes: [[texte, n° du style attendu], …] ; tout part du style 0 ; par: [[n° des lignes du point 1], …]
     tableur     des formules à écrire. titre, cols, ligs, cellules: { A1: 'texte ou nombre' }, cibles: [[adresse, formule attendue], …] ; par. Une formule est juste si elle suit encore quand les nombres changent.
     atelier     des choix avec aperçu en direct. apercu: 'graphe' | 'diapo' | 'soiree' (champs avec h: heure) | 'score' (d: points de chaque choix) | 'prompt' (les choix mis bout à bout), champs: [{ c: clé, l: nom, o: [bon choix, autres…], d: [données de l'aperçu] }, …] ; par ; graphe : donnees: [[nom, valeur], …]
     robot       2 points (arriver ; en max blocs au plus). w, h, dep: [x, y, sens 0 haut 1 droite 2 bas 3 gauche], arr: [x, y], murs: [[x, y], …], max
     bug         2 points (la ligne fautive ; la correction). lignes: [[texte, type ev|ac|lo|si|va, niveau], …], faute: n°, o: [bonne correction, autres…]
     page        2 points comme reperer (ou 1 si pts n'en a qu'un). url, ou app + titre ; zones: [[html, juste ? (null = décor), classe : gros, petit, photo, alerte], …] ; un: true = une seule réponse ; photos: true = une grille d'images étiquetées ; modele: { l, url, z: [[html, classe], …] } + ici : deux pages à comparer
     motdepasse  2 points (long et varié ; rien à deviner). qui, fiche: [[nom, valeur], …], interdits: [infos sans accent ni majuscule]. Le mot de passe inventé n'est ni gardé ni envoyé.
     requete     2 points (ou 1). mots: [[mot ou opérateur, utile ?], …]
     pegi        2 points (l'âge ; les pictogrammes exacts). jeu, contenu: [phrases], age, pictos: [noms de fichiers]
     blocs       un programme à compléter. lignes: [[texte avec ___, type, niveau, [bon bloc, autres…]], …] ; par: [[n° des trous du point 1], …] */
window.Epreuve = (function () {
  'use strict';
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    ok: ic('<path d="M20 6 9 17l-5-5"/>'),
    photo: ic('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>'),
    refaire: ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    qui: ic('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    dossier: '<svg viewBox="0 0 64 52" aria-hidden="true"><path d="M3 9a5 5 0 0 1 5-5h14.5a5 5 0 0 1 3.6 1.5L30 9.500h26a5 5 0 0 1 5 5V43a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#3d9be0"/><path d="M3 18a4 4 0 0 1 4-4h50a4 4 0 0 1 4 4v25a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#62b6f2"/></svg>',
    globe: ic('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.500 14.500 0 0 0 0-20"/><path d="M2 12h20"/>'),
    points: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>'
  };
  const ech = t => String(t).replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
  const cote = (s, plus) => `<div class="ep-cote"><div class="ep-outils">${plus}<button type="button" class="btn ghost" data-e="zero"${s.fait.length ? '' : ' disabled'}>${IC.refaire} Refaire la simulation</button></div><div class="ep-journal"><strong>Ce que tu as fait</strong>${s.fait.length ? `<ol>${s.fait.map(x => `<li>${x[0].toUpperCase() + x.slice(1)}</li>`).join('')}</ol>` : '<p>Rien pour l’instant.</p>'}</div></div>`;
  const aide = t => `<p class="fq-aide">${t}</p>`, question = t => `<div class="fq-q" tabindex="-1">${t}</div>`;
  const norme = t => String(t).normalize('NFD').replace(/[\u0300-\u036f\s.\-/]/g, '').toLowerCase();
  const avatar = (img, t = 40) => img ? `<img src="../assets/img/${img}.webp" alt="" width="${t}" height="${t}">` : `<span class="ep-anonyme">${IC.qui}</span>`;

  const FORMATS = {
    qcm: {
      vue: (e, s, m) => question(e.t || e.pts[0][1]) + `<div class="fq-opts" role="group" aria-label="Réponses">${m(e.pts[0][2]).map((j, p) => `<button type="button" class="fq-o" data-e="${j}" aria-pressed="${s.j === j}"><b aria-hidden="true">${String.fromCharCode(65 + p)}</b><span>${e.pts[0][2][j]}</span></button>`).join('')}</div>`,
      clic(e, s, v) { s.j = +v; }, pret: (e, s) => s.j != null, juge: (e, s) => [s.j === 0]
    },
    ecrire: {
      vue: (e, s) => question(e.t) + `<label class="fq-ligne"><span>${e.label || 'Ta réponse'} :</span><input class="fq-champ" type="text"${e.nombre ? ' inputmode="numeric"' : ''} style="width:${e.large || 14}ch" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${(s.x || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}"></label>`,
      clic() { }, pret: (e, s) => !!(s.x || '').trim(), juge: (e, s) => [e.bon.some(b => norme(b) === norme(s.x.trim().replace(/^(un|une|le|la|les|du|des)\s+/i, '')))]
    },
    cocher: {
      vue: (e, s, m) => aide('Plusieurs réponses sont possibles.') + question(e.t) + `<div class="fq-opts ep-deux" role="group" aria-label="Réponses">${m(e.o.map(x => x[0])).map(j => `<button type="button" class="fq-o fq-case" data-e="${j}" aria-pressed="${!!s[j]}"><b aria-hidden="true">${s[j] ? IC.ok : ''}</b><span>${e.o[j][0]}</span></button>`).join('')}</div>`,
      clic(e, s, v) { s[v] = !s[v]; }, pret: (e, s) => e.o.some((x, j) => s[j]),
      juge: (e, s) => [e.o.every((x, j) => !x[1] || s[j]), e.o.every((x, j) => x[1] || !s[j]) && e.o.some((x, j) => s[j])]
    },
    trous: {
      vue(e, s, m) {
        const mots = [...e.mots, ...e.pieges], t = s.t = s.t || e.mots.map(() => null), ici = t.indexOf(null); let k = 0;
        return aide('Touche un mot : il se place dans le premier trou libre. Touche un trou rempli pour le vider.') + question(e.t)
          + `<p class="ep-texte">${e.texte.replace(/___/g, () => { const n = k++; return t[n] == null ? `<span class="fq-trou${n === ici ? ' ici' : ''}"><span class="sr-only">trou ${n + 1}</span></span>` : `<button type="button" class="fq-trou plein" data-e="t${n}" aria-label="Trou ${n + 1} : ${mots[t[n]]}. Vider">${mots[t[n]]}</button>`; })}</p>
          <div class="fq-mots" role="group" aria-label="Mots">${m(mots).map(j => `<button type="button" class="fq-mot" data-e="m${j}"${t.includes(j) || ici < 0 ? ' disabled' : ''}>${mots[j]}</button>`).join('')}</div>`;
      },
      clic(e, s, v) { const n = +v.slice(1); if (v[0] === 't') s.t[n] = null; else { const k = s.t.indexOf(null); if (k >= 0) s.t[k] = n; } },
      pret: (e, s) => !!s.t && !s.t.includes(null), juge: (e, s) => e.par.map(l => l.every(n => s.t[n] === n))
    },
    classer: {
      vue(e, s, m) {
        s.b = s.b || {}; const L = m(e.cartes.map(x => x[0])), carte = i => `<button type="button" class="ep-carte" data-e="c${i}" aria-pressed="${s.c === i}">${e.cartes[i][0]}</button>`, libres = L.filter(i => s.b[i] == null);
        return aide('Touche une carte, puis la boîte où elle va. Tu peux déplacer une carte déjà rangée.') + question(e.t)
          + `<div class="ep-cartes" role="group" aria-label="Cartes à ranger">${libres.length ? libres.map(carte).join('') : '<p class="ep-vide">Toutes les cartes sont rangées.</p>'}</div>
          <div class="ep-boites" style="--nb:${e.boites.length}">${e.boites.map((b, j) => `<div class="ep-boite"><button type="button" class="ep-boite-t" data-e="b${j}"${s.c == null ? ' disabled' : ''}>${b}</button>${L.filter(i => s.b[i] === j).map(carte).join('')}</div>`).join('')}</div>`;
      },
      clic(e, s, v) { const n = +v.slice(1); if (v[0] === 'c') s.c = s.c === n ? null : n; else if (s.c != null) { s.b[s.c] = n; s.c = null; } },
      pret: (e, s) => !!s.b && e.cartes.every((x, i) => s.b[i] != null), juge: (e, s) => e.par.map(l => l.every(i => s.b[i] === e.cartes[i][1]))
    },
    ordre: {
      vue(e, s, m) {
        s.l = s.l || []; const n = s.l.length;
        return aide('Touche les étapes dans l’ordre. Touche une étape numérotée pour l’enlever.') + question(e.t)
          + `<div class="ep-ordre" role="group" aria-label="Étapes">${m(e.o).map(j => { const k = s.l.indexOf(j); return `<button type="button" class="ep-carte ep-pas" data-e="${j}" aria-pressed="${k >= 0}"><b>${k >= 0 ? k + 1 : ''}</b><span>${e.o[j]}</span></button>`; }).join('')}</div>`;
      },
      clic(e, s, v) { const k = s.l.indexOf(+v); k >= 0 ? s.l.splice(k, 1) : s.l.push(+v); },
      pret: (e, s) => !!s.l && s.l.length === e.o.length, juge: (e, s) => e.par.map(l => l.every(i => s.l[i] === i))
    },
    placer: {
      vue(e, s, m) {
        s.b = s.b || {}; const prise = n => Object.keys(s.b).find(i => s.b[i] === n), T = e.points || m(e.cibles).map(j => j), nom = n => String.fromCharCode(65 + (e.points ? n : T.indexOf(n)));
        const cible = j => { const [g, x] = e.cibles[j].split(':'); if (g === 'app') { const [f, t] = x.split('|'); return `<img src="../assets/img/apps/${f}.webp" alt="" width="60" height="60"><span>${t}</span>`; } const v = document.querySelector(`.cx-carte[data-cx="${x}"] .cx-svg`).cloneNode(true); v.setAttribute('viewBox', '4 6 108 108'); v.removeAttribute('role'); v.removeAttribute('aria-label'); v.setAttribute('aria-hidden', 'true'); v.querySelector('rect').remove(); return v.outerHTML; };
        const bouton = (n, style, html, cl) => `<button type="button" class="${cl}" data-e="b${n}" ${style} aria-label="Repère ${nom(n)}${prise(n) != null ? ', occupé' : ''}" aria-pressed="${prise(n) != null}"${s.c == null && prise(n) == null ? ' disabled' : ''}>${html}<b>${nom(n)}</b></button>`;
        return aide('Touche une étiquette, puis le repère où elle va. Tu peux changer d’avis.') + question(e.t) + `<div class="ep-placer${e.points ? '' : ' tuiles'}">`
          + (e.points ? `<figure class="ep-photo"><div><img src="../assets/img/${e.img}.webp" alt=""><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${e.points.filter(p => p[2]).map(p => `<path d="M${p[0]} ${p[1]}L${p[2]} ${p[3]}"/>`).join('')}</svg>${e.points.filter(p => p[2]).map(p => `<i style="left:${p[2]}%;top:${p[3]}%"></i>`).join('')}${e.points.map(([x, y], n) => bouton(n, `style="left:${x}%;top:${y}%"`, '', 'ep-pin')).join('')}</div>${e.credit ? `<figcaption>${e.credit}</figcaption>` : ''}</figure>` : `<div class="ep-tuiles">${T.map(n => bouton(n, '', cible(n), 'ep-tuile')).join('')}</div>`)
          + `<div class="ep-etiq" role="group" aria-label="Étiquettes">${m(e.cartes.map(x => x[0])).map(i => `<button type="button" class="ep-carte ep-pas" data-e="c${i}" aria-pressed="${s.c === i}"><b>${s.b[i] != null ? nom(s.b[i]) : ''}</b><span>${e.cartes[i][0]}</span></button>`).join('')}</div></div>`;
      },
      clic(e, s, v) {
        const n = +v.slice(1); if (v[0] === 'c') { s.c = s.c === n ? null : n; return; }
        const i = Object.keys(s.b).find(k => s.b[k] === n); if (i != null) delete s.b[i];
        if (s.c != null) { s.b[s.c] = n; s.c = null; }
      },
      pret: (e, s) => !!s.b && e.cartes.every((x, i) => s.b[i] != null), juge: (e, s) => e.par.map(l => l.every(i => s.b[i] === e.cartes[i][1]))
    },
    bits: {
      vue: (e, s) => aide('Touche une lampe pour l’allumer (1) ou l’éteindre (0).') + question(e.t) + `<div class="ep-bits" role="group" aria-label="Lampes">${[128, 64, 32, 16, 8, 4, 2, 1].map(p => `<button type="button" data-e="${p}" aria-pressed="${!!s[p]}" aria-label="Lampe ${p}"><b>${s[p] ? 1 : 0}</b><span>${p}</span></button>`).join('')}</div>`,
      clic(e, s, v) { s[v] = !s[v]; }, pret: (e, s) => [128, 64, 32, 16, 8, 4, 2, 1].some(p => s[p]),
      juge: (e, s) => [[128, 64, 32, 16, 8, 4, 2, 1].reduce((a, p) => a + (s[p] ? p : 0), 0) === e.nombre]
    },
    reperer: {
      vue: (e, s, m) => aide(e.aide ? e.aide : e.fichiers ? 'Touche tous les fichiers concernés. Touche encore pour annuler.' : 'Touche tous les messages concernés. Touche encore pour annuler.') + question(e.t)
        + (e.fichiers ? `<div class="ep-fil ep-fics"><p class="ep-fil-tete"><img src="../assets/img/apps/fichiers.webp" alt="" width="40" height="40"><strong>${e.avec}</strong></p><div>${m(e.messages.map(x => x[0])).map(j => `<button type="button" class="ep-bulle" data-e="${j}" aria-pressed="${!!s[j]}">${e.messages[j][0]}</button>`).join('')}</div></div>` : '')
        + (e.fichiers ? '' : `<div class="ep-fil"><p class="ep-fil-tete">${avatar(e.img)}<strong>${e.avec}</strong></p>${e.messages.map((x, j) => `<button type="button" class="ep-bulle" data-e="${j}" aria-pressed="${!!s[j]}">${x[0]}</button>`).join('')}</div>`),
      clic(e, s, v) { s[v] = !s[v]; }, pret: (e, s) => e.messages.some((x, j) => s[j]),
      juge: (e, s) => [e.messages.every((x, j) => !x[1] || s[j]), e.messages.every((x, j) => x[1] || !s[j]) && e.messages.some((x, j) => s[j])]
    },

    /* Simulateur : l'élève agit dans une fausse app de messages. Rien ne dit si un geste est bon.
       contacts: [{ nom, img, fil: [messages reçus], choix: [[message à envoyer, effet], …] }] ; le premier est le compte à problème.
       effet : 'faute' (répondre, se venger) · 'aide' (prévenir un adulte) · '' (sans effet) */
    messagerie: {
      vue(e, s) {
        s.o = s.o || 0; s.env = s.env || {}; s.fait = s.fait || []; const c = e.contacts[s.o], bloque = s.bloque === s.o || (s.bloques || []).includes(s.o), parti = bloque || (s.vides || []).includes(s.o);
        return aide('Touche l’iPad comme dans la vraie vie. Fais tout ce qui te semble utile, dans l’ordre que tu veux.') + question(e.t)
          + `<div class="ep-simu"><div class="ep-ipad"><div class="ep-liste" role="group" aria-label="Conversations"><p>Messages</p>${e.contacts.map((x, i) => `<button type="button" data-e="o${i}" aria-pressed="${i === s.o}">${avatar(x.img)}<span><strong>${x.nom}</strong><small>${(s.vides || []).includes(i) || (s.bloques || []).includes(i) ? 'Aucun message' : (s.env[i] || x.fil).at(-1).replace(/^<i>.*?<\/i>/, '')}</small></span></button>`).join('')}</div>
          <div class="ep-conv"><div class="ep-conv-tete"><strong>${c.nom}</strong><button type="button" class="ep-plus" data-e="menu" aria-expanded="${!!s.menu}" aria-label="Options de la conversation">${IC.points}</button>${s.menu ? `<div class="ep-menu"><button type="button" data-e="signaler">Signaler le compte</button><button type="button" data-e="bloquer">Bloquer ce compte</button><button type="button" data-e="vider">Supprimer la conversation</button></div>` : ''}</div>
          <div class="ep-msgs">${parti ? `<p class="ep-sys">${bloque ? 'Tu as bloqué ce compte. La conversation a disparu.' : 'La conversation est supprimée.'}</p>` : c.fil.map(x => `<p class="ep-recu">${x}</p>`).join('') + (s.env[s.o] || []).map(x => `<p class="ep-envoye">${x}</p>`).join('')}</div>
          ${bloque ? '' : s.ecrit ? `<div class="ep-choix" role="group" aria-label="Messages à envoyer">${c.choix.map((x, k) => `<button type="button" data-e="e${k}">${x[0]}</button>`).join('')}</div>` : `<button type="button" class="ep-champ" data-e="ecrire">Écrire un message…</button>`}</div></div>
          ${cote(s, `<button type="button" class="btn ghost" data-e="capture">${IC.photo} Faire une capture d’écran</button>`)}</div>`;
      },
      clic(e, s, v) {
        const c = e.contacts[s.o], n = +v.slice(1), noter = t => { if (s.fait.at(-1) !== t) s.fait.push(t); }, parti = [...(s.bloques || []), ...(s.vides || [])].includes(s.o), menu = s.menu; s.menu = false;
        if (/^o\d/.test(v)) { s.o = n; s.ecrit = false; }
        else if (v === 'menu') s.menu = !menu;
        else if (v === 'ecrire') s.ecrit = true;
        else if (/^e\d/.test(v)) { const [t, effet] = c.choix[n]; (s.env[s.o] = s.env[s.o] || []).push(t); s.ecrit = false; if (effet) s[effet] = true; noter(`message envoyé à ${c.nom}`); }
        else if (v === 'capture') { noter(`capture de « ${c.nom} »`); if (!s.o && !parti) s.preuve = true; }
        else if (v === 'signaler') { noter(`${c.nom} signalé`); if (!s.o) s.signale = true; }
        else if (v === 'bloquer') { noter(`${c.nom} bloqué`); (s.bloques = s.bloques || []).push(s.o); s.ecrit = false; }
        else if (v === 'vider') { noter(`conversation avec ${c.nom} supprimée`); (s.vides = s.vides || []).push(s.o); }
        else if (v === 'zero') Object.keys(s).forEach(k => delete s[k]);
      },
      pret: (e, s) => !!(s.fait && s.fait.length),
      juge: (e, s) => [!s.faute, !!s.preuve, !!s.signale && (s.bloques || []).includes(0), !!s.aide]
    },

    /* App Fichiers. dossiers: [noms] ; fichiers: [{ nom, ext, d n° de dossier, c contenu }] ; juge(f) reçoit la liste finale (d = -1 : supprimé) */
    fichiers: {
      vue(e, s) {
        s.f = s.f || e.fichiers.map(x => ({ ...x })); s.o = s.o || 0; s.fait = s.fait || []; const L = s.f.map((x, i) => i).filter(i => s.f[i].d === s.o), f = s.f[s.sel];
        const ic = x => `<i class="ep-ic ${x.ext}" aria-hidden="true">${x.ext.toUpperCase()}</i>`;
        return aide('Touche un fichier pour voir ce qu’il contient et ce que tu peux faire.') + question(e.t) + `<div class="ep-simu"><div class="ep-ipad"><div class="ep-liste ep-dossiers" role="group" aria-label="Dossiers"><p>Fichiers</p>${e.dossiers.map((x, i) => `<button type="button" data-e="o${i}" aria-pressed="${i === s.o}">${IC.dossier}<span><strong>${x}</strong></span></button>`).join('')}</div>
          <div class="ep-conv"><div class="ep-conv-tete"><strong>${e.dossiers[s.o]}</strong></div>
          <div class="ep-fichiers">${L.length ? L.map(i => `<button type="button" data-e="f${i}" aria-pressed="${s.sel === i}">${ic(s.f[i])}<span>${ech(s.f[i].nom)}.${s.f[i].ext}</span></button>`).join('') : '<p class="ep-sys">Ce dossier est vide.</p>'}</div>
          ${f ? `<div class="ep-choix"><p><strong>Contenu :</strong> ${f.c}</p>${s.mode === 'nom' ? `<div class="ep-nom"><input type="text" class="fq-champ" data-ok="ok" aria-label="Nouveau nom" value="${ech(s.x || '')}" autocomplete="off" autocorrect="off" spellcheck="false"><span>.${f.ext}</span><button type="button" data-e="ok">OK</button></div>` : s.mode === 'ou' ? `<div class="ep-rang">${e.dossiers.map((x, i) => i === s.o ? '' : `<button type="button" data-e="v${i}">${x}</button>`).join('')}</div>` : '<div class="ep-rang"><button type="button" data-e="ou">Déplacer</button><button type="button" data-e="nom">Renommer</button><button type="button" data-e="sup">Supprimer</button></div>'}</div>` : ''}</div></div>${cote(s, '')}</div>`;
      },
      clic(e, s, v) {
        const n = +v.slice(1), f = s.f && s.f[s.sel], nom = x => `« ${ech(x.nom)} »`;
        if (/^o\d/.test(v)) { s.o = n; s.sel = s.mode = null; }
        else if (/^f\d/.test(v)) { s.sel = s.sel === n ? null : n; s.mode = null; }
        else if (v === 'nom') { s.mode = 'nom'; s.x = f.nom; }
        else if (v === 'ou') s.mode = 'ou';
        else if (v === 'ok') { const x = (s.x || '').trim().replace(/\s+/g, ' ').replace(new RegExp('\\.' + f.ext + '$', 'i'), ''); if (x && x !== f.nom) { s.fait.push(`${nom(f)} renommé en « ${ech(x)} »`); f.nom = x; } s.mode = null; }
        else if (/^v\d/.test(v)) { s.fait.push(`${nom(f)} déplacé dans ${e.dossiers[n]}`); f.d = n; s.sel = s.mode = null; }
        else if (v === 'sup') { s.fait.push(`${nom(f)} supprimé`); f.d = -1; s.sel = null; }
        else if (v === 'zero') Object.keys(s).forEach(k => delete s[k]);
      },
      pret: (e, s) => !!(s.fait && s.fait.length), juge: (e, s) => e.juge(s.f.map(x => ({ d: x.d, nom: norme(x.nom) })))
    },

    /* Réglages › Stockage. besoin en Mo ; elements: [[nom, taille affichée, Mo, détail, app, à garder ?], …] ; bons: [n° à supprimer] */
    stockage: {
      vue: (e, s) => aide('Touche ce que tu veux supprimer. Touche encore pour garder.') + question(e.t) + `<div class="ep-ipad ep-seul"><div class="ep-conv"><div class="ep-conv-tete"><strong>Stockage de l’iPad</strong></div><div class="ep-stock"><p>${e.etat}</p>${e.elements.map((x, i) => `<button type="button" data-e="${i}" aria-pressed="${!!s[i]}"><img src="../assets/img/apps/${x[4]}.webp" alt="" width="40" height="40"><span><strong>${x[0]}</strong><small>${x[3]}</small></span><em>${x[1]}</em><b>${s[i] ? 'À supprimer' : 'Garder'}</b></button>`).join('')}</div></div></div>`,
      clic(e, s, v) { s[v] = !s[v]; }, pret: (e, s) => e.elements.some((x, i) => s[i]),
      juge: (e, s) => [e.elements.reduce((a, x, i) => a + (s[i] ? x[2] : 0), 0) >= e.besoin && !e.elements.some((x, i) => s[i] && x[5]), e.elements.every((x, i) => !!s[i] === e.bons.includes(i))]
    },

    /* Pages : exporter une copie, puis l'envoyer. formats: [[code, libellé], …] ; vers: [[nom, code attendu, avatar], …] ; le dernier envoi compte */
    exporter: {
      vue(e, s) {
        s.fait = s.fait || []; s.env = s.env || {};
        return aide('Touche l’iPad comme si tu étais dans Pages.') + question(e.t) + `<div class="ep-simu"><div class="ep-ipad ep-seul"><div class="ep-conv"><div class="ep-conv-tete ep-pages"><img src="../assets/img/apps/pages.webp" alt="" width="34" height="34"><strong>${e.doc}</strong><button type="button" class="ep-plus" data-e="menu" aria-expanded="${!!s.menu}" aria-label="Options du document">${IC.points}</button>${s.menu ? `<div class="ep-menu">${e.formats.map(([k, l]) => `<button type="button" data-e="x${k}">${l}</button>`).join('')}</div>` : ''}</div><div class="ep-feuille"><div>${e.page}</div></div>${s.fmt ? `<div class="ep-choix"><p>Ta copie est prête : <strong>${s.fmt}</strong>. À qui l’envoies-tu ?</p><div class="ep-rang">${e.vers.map((x, i) => `<button type="button" data-e="v${i}">${x[0]}</button>`).join('')}</div></div>` : ''}</div></div>${cote(s, '')}</div>`;
      },
      clic(e, s, v) {
        const n = +v.slice(1), m = s.menu; s.menu = false;
        if (v === 'menu') s.menu = !m;
        else if (v[0] === 'x') s.fmt = v.slice(1);
        else if (v[0] === 'v') { s.env[n] = s.fmt; s.fait.push(`copie ${s.fmt} envoyée à ${e.vers[n][0]}`); s.fmt = null; }
        else if (v === 'zero') Object.keys(s).forEach(k => delete s[k]);
      },
      pret: (e, s) => !!s.env && e.vers.every((x, i) => s.env[i]), juge: (e, s) => e.vers.map((x, i) => s.env[i] === x[1])
    },

    /* Panne : on teste, puis on conclut. tests: [[action, résultat, utile ?], …] ; causes: [bonne, autres…] */
    enquete: {
      vue(e, s, m) {
        s.v = s.v || [];
        return aide('Fais les tests qui te semblent utiles, puis choisis la cause.') + question(e.t) + `<div class="ep-simu"><div class="ep-ipad ep-seul"><div class="ep-conv"><div class="ep-conv-tete ep-url"><strong>${e.url}</strong></div><div class="ep-panne">${IC.globe}<p>${e.ecran}</p></div></div></div>
          <div class="ep-cote"><strong>Tes tests</strong><div class="ep-tests">${e.tests.map((x, i) => `<div><button type="button" class="ep-carte" data-e="t${i}" aria-pressed="${s.v.includes(i)}">${x[0]}</button>${s.v.includes(i) ? `<p>→ ${x[1]}</p>` : ''}</div>`).join('')}</div></div></div>
          <h4 class="ep-conclu">Ta conclusion : d’où vient la panne ?</h4><div class="fq-opts ep-deux" role="group" aria-label="Causes">${m(e.causes).map((j, p) => `<button type="button" class="fq-o" data-e="c${j}" aria-pressed="${s.c === j}"><b aria-hidden="true">${String.fromCharCode(65 + p)}</b><span>${e.causes[j]}</span></button>`).join('')}</div>`;
      },
      clic(e, s, v) { const n = +v.slice(1); if (v[0] === 'c') s.c = n; else if (!s.v.includes(n)) s.v.push(n); },
      pret: (e, s) => s.c != null, juge: (e, s) => [s.c === 0, e.tests.every((x, i) => !x[2] || s.v.includes(i))]
    },

    rediger: {
      vue(e, s, m) {
        s.r = s.r || {}; const plat = e.champs.flatMap((c, i) => (c.o || []).map((x, j) => [i, j])), melange = m(plat.map(([i, j]) => e.champs[i].o[j]));
        const valeur = (c, i) => c.o ? (s.r[i] != null ? c.o[s.r[i]] : '') : (s.r[i] || []).map(n => e.contacts[n]).join(', ');
        const choix = (c, i) => c.o ? melange.map(q => plat[q]).filter(q => q[0] === i).map(([, j]) => `<button type="button" data-e="o${j}" aria-pressed="${s.r[i] === j}">${c.o[j]}</button>`) : e.contacts.map((x, n) => `<button type="button" data-e="k${n}" aria-pressed="${(s.r[i] || []).includes(n)}">${x}</button>`);
        return aide('Touche une ligne, puis choisis ce que tu veux y mettre. Tu peux changer d’avis.') + question(e.t) + `<div class="ep-ipad ep-seul ep-long"><div class="ep-conv"><div class="ep-conv-tete ep-pages"><img src="../assets/img/apps/${e.app}.webp" alt="" width="34" height="34"><strong>${e.titre}</strong></div><div class="ep-form">${e.champs.map((c, i) => `<button type="button" class="ep-ligne" data-e="r${i}" aria-expanded="${s.o === i}"><b>${c.l}</b><span${valeur(c, i) ? '' : ' class="vide"'}>${valeur(c, i) || 'Choisir…'}</span></button>${s.o === i ? `<div class="ep-choix" role="group" aria-label="${c.l}">${choix(c, i).join('')}</div>` : ''}`).join('')}</div></div></div>`;
      },
      clic(e, s, v) {
        const n = +v.slice(1); if (v[0] === 'r') { s.o = s.o === n ? null : n; return; }
        if (v[0] === 'o') { s.r[s.o] = n; s.o = null; return; }
        const la = (s.r[s.o] || []).includes(n); e.champs.forEach((c, i) => { if (!c.o) s.r[i] = (s.r[i] || []).filter(x => x !== n); }); if (!la) s.r[s.o].push(n);
      },
      pret: (e, s) => !!s.r && e.champs.every((c, i) => c.o ? s.r[i] != null : (s.r[i] || []).length),
      juge: (e, s) => e.par.map(l => l.every(i => e.champs[i].o ? s.r[i] === 0 : [...s.r[i]].sort().join() === e.champs[i].c.join()))
    },

    boite: {
      vue(e, s, m) {
        s.r = s.r || {}; const L = m(e.mails.map(x => x.objet)), k = s.o == null ? (s.o = L[0]) : s.o, x = e.mails[k];
        return aide('Ouvre chaque message, puis choisis ce que tu en fais. Tu peux changer d’avis.') + question(e.t) + `<div class="ep-ipad ep-large"><div class="ep-liste ep-mails" role="group" aria-label="Messages reçus"><p>Réception</p>${L.map(i => `<button type="button" data-e="m${i}" aria-pressed="${i === k}"><b class="ep-ini" aria-hidden="true">${s.r[i] != null ? IC.ok : e.mails[i].de.replace(/^(M\.|Mme) /, '')[0]}</b><span><strong>${e.mails[i].de}</strong><small>${e.mails[i].objet}</small></span></button>`).join('')}</div>
          <div class="ep-conv"><div class="ep-mail"><h4>${x.objet}</h4><p class="ep-entete"><strong>De :</strong> ${x.de} &lt;${x.adr}&gt;<br><strong>À :</strong> ${x.a}</p><p>${x.corps}</p></div><div class="ep-choix"><div class="ep-rang" role="group" aria-label="Que faire ?">${e.actions.map((t, j) => `<button type="button" data-e="a${j}" aria-pressed="${s.r[k] === j}">${t}</button>`).join('')}</div></div></div></div>`;
      },
      clic(e, s, v) { const n = +v.slice(1); if (v[0] === 'm') s.o = n; else s.r[s.o] = n; },
      pret: (e, s) => !!s.r && e.mails.every((x, i) => s.r[i] != null), juge: (e, s) => e.par.map(l => l.every(i => s.r[i] === e.mails[i].r))
    },

    moderer: {
      vue(e, s, m) {
        s.r = s.r || {};
        return aide('Choisis un geste pour chaque ligne. Tu peux changer d’avis.') + question(e.t) + `<div class="ep-ipad ep-seul ep-long"><div class="ep-conv"><div class="ep-conv-tete ep-pages">${e.app ? `<img src="../assets/img/apps/${e.app}.webp" alt="" width="34" height="34">` : ''}<strong>${e.titre}</strong></div><div class="ep-posts">${e.regles ? `<p class="ep-regles">${e.regles}</p>` : ''}${m(e.posts.map(x => x[1])).map(i => `<div class="ep-post"><p>${e.posts[i][0] ? `<strong>${e.posts[i][0]}</strong> ` : ''}${e.posts[i][1]}</p><div role="group" aria-label="Geste">${e.actions.map((t, j) => `<button type="button" data-e="p${i}_${j}" aria-pressed="${s.r[i] === j}">${t}</button>`).join('')}</div></div>`).join('')}</div></div></div>`;
      },
      clic(e, s, v) { const [i, j] = v.slice(1).split('_').map(Number); s.r[i] = j; },
      pret: (e, s) => !!s.r && e.posts.every((x, i) => s.r[i] != null), juge: (e, s) => e.par.map(l => l.every(i => s.r[i] === e.posts[i][2]))
    },

    reglages: {
      vue(e, s) {
        s.r = s.r || e.lignes.map(x => x[2]);
        return aide('Change seulement ce qui est utile.') + question(e.t) + `<div class="ep-ipad ep-seul ep-long"><div class="ep-conv"><div class="ep-conv-tete ep-pages">${e.app ? `<img src="../assets/img/apps/${e.app}.webp" alt="" width="34" height="34">` : ''}<strong>${e.titre}</strong></div><div class="ep-regl">${e.lignes.map((x, i) => `<div class="ep-reglage"><p><strong>${x[0]}</strong>${x[1] ? `<small>${x[1]}</small>` : ''}</p>${x[4] ? `<div class="ep-seg" role="group" aria-label="${x[0]}">${x[4].map((t, j) => `<button type="button" data-e="g${i}_${j}" aria-pressed="${s.r[i] === j}">${t}</button>`).join('')}</div>` : `<button type="button" class="ep-inter" role="switch" data-e="g${i}_${s.r[i] ? 0 : 1}" aria-checked="${!!s.r[i]}" aria-label="${x[0]}"><i></i></button>`}</div>`).join('')}</div></div></div>`;
      },
      clic(e, s, v) { const [i, j] = v.slice(1).split('_').map(Number); s.r[i] = j; s.vu = true; },
      pret: (e, s) => !!s.vu, juge: (e, s) => { const bouge = e.lignes.some((x, i) => s.r[i] !== x[2]); return [e.lignes.every((x, i) => x[2] === x[3] || s.r[i] === x[3]), bouge && e.lignes.every((x, i) => x[2] !== x[3] || s.r[i] === x[3])]; }
    }
  };

  /* ---------- Simulateurs de création ---------- */
  const cadre = (e, corps, cl = '') => `<div class="ep-ipad ep-seul ep-long ${cl}"><div class="ep-conv"><div class="ep-conv-tete ep-pages">${e.app ? `<img src="../assets/img/apps/${e.app}.webp" alt="" width="34" height="34">` : ''}<strong>${e.titre}</strong></div>${corps}</div></div>`;
  const choixDe = (e, m) => { const plat = e.champs.flatMap((c, i) => c.o.map((x, j) => [i, j])), l = m(plat.map(([i, j]) => e.champs[i].o[j])).map(q => plat[q]); return i => l.filter(q => q[0] === i).map(q => q[1]); };
  /* Lecture d'une formule : + - * / ( ) cellules, plages, SOMME, MOYENNE, MIN, MAX. lire(adresse) donne un nombre ou du texte. */
  function calcul(src, lire) {
    const J = src.toUpperCase().replace(/[×]/g, '*').replace(/÷/g, '/').replace(/−/g, '-').match(/\d+(?:[.,]\d+)?|[A-Z]+\d+|[A-Z]+|[-+*/():;]|\S/g) || []; let i = 0;
    const non = () => { throw Error('formule'); }, num = a => { const v = lire(a); if (v === '') return 0; return typeof v === 'number' ? v : non(); };
    function facteur() {
      const x = J[i++]; if (x === undefined) non();
      if (x === '-') return -facteur();
      if (x === '(') { const v = somme(); if (J[i++] !== ')') non(); return v; }
      if (/^\d/.test(x)) return parseFloat(x.replace(',', '.'));
      if (/^[A-Z]+\d+$/.test(x)) return num(x);
      if (J[i++] !== '(') non(); const L = [];
      do {
        if (J[i + 1] === ':') { const a = J[i], b = J[i + 2]; if (!/^[A-Z]\d+$/.test(a) || !/^[A-Z]\d+$/.test(b || '')) non(); const [c1, c2] = [a.charCodeAt(0), b.charCodeAt(0)].sort((p, q) => p - q), [l1, l2] = [+a.slice(1), +b.slice(1)].sort((p, q) => p - q); if (l2 > 99) non(); for (let c = c1; c <= c2; c++) for (let l = l1; l <= l2; l++) { const v = lire(String.fromCharCode(c) + l); if (typeof v === 'number') L.push(v); } i += 3; } else L.push(somme());
      } while (J[i] === ';' && ++i);
      if (J[i++] !== ')' || !L.length) non(); const t = L.reduce((p, q) => p + q, 0);
      return x === 'SOMME' || x === 'SUM' ? t : x === 'MOYENNE' || x === 'AVERAGE' ? t / L.length : x === 'MIN' ? Math.min(...L) : x === 'MAX' ? Math.max(...L) : non();
    }
    function produit() { let v = facteur(); while (J[i] === '*' || J[i] === '/') { const o = J[i++], w = facteur(); if (o === '/' && !w) non(); v = o === '*' ? v * w : v / w; } return v; }
    function somme() { let v = produit(); while (J[i] === '+' || J[i] === '-') { const o = J[i++], w = produit(); v = o === '+' ? v + w : v - w; } return v; }
    const v = somme(); if (i < J.length) non(); return v;
  }
  const nb = t => /^-?\d+([.,]\d+)?$/.test(String(t).trim()) ? parseFloat(String(t).replace(',', '.')) : null;
  const fermer = t => { t = t.trim(); return t[0] === '=' && t.split('(').length === t.split(')').length + 1 ? t + ')' : t; };
  /* Valeur d'une cellule. F : { adresse: formule } ; bouge(n, k) change les nombres de départ */
  function valeurDe(e, F, a, bouge = n => n, vus = []) {
    const t = a in F ? F[a] : e.cellules[a]; if (t == null || t === '') return '';
    if (String(t)[0] !== '=') { const n = nb(t); return n === null ? String(t) : a in F ? n : bouge(n, Object.keys(e.cellules).indexOf(a)); }
    if (vus.includes(a)) throw Error('boucle'); return calcul(t.slice(1), b => valeurDe(e, F, b, bouge, vus.concat(a)));
  }
  const suit = (e, a, f) => { const B = Object.fromEntries(e.cibles); if (!f || f[0] !== '=') return false; return [n => n, (n, k) => n * 2 + k * 1.7 + 1, (n, k) => n + k * k + 3].every(b => { try { return Math.abs(valeurDe(e, { ...B, [a]: f }, a, b) - valeurDe(e, B, a, b)) < 1e-6; } catch (x) { return false; } }); };
  function graphe(e, r) {
    const type = r.type || 0, D = [...e.donnees]; if (r.tri === 0) D.sort((a, b) => b[1] - a[1]); if (r.tri === 1) D.sort((a, b) => a[0].localeCompare(b[0], 'fr'));
    const max = Math.max(...D.map(x => x[1])), tot = D.reduce((t, x) => t + x[1], 0), L = 420 / D.length, C = ['#1f6fbf', '#b43703', '#0f7a56', '#8a3fb0', '#a85a08', '#5c5c64', '#b4235a'], y = v => 170 - v / max * 135; let g = '', a0 = -Math.PI / 2;
    if (type === 'secteurs') D.forEach(([t, v], i) => { const a = a0 + v / tot * 2 * Math.PI, p = z => `${(120 + 82 * Math.cos(z)).toFixed(1)} ${(105 + 82 * Math.sin(z)).toFixed(1)}`; g += `<path d="M120 105 L${p(a0)} A82 82 0 ${a - a0 > Math.PI ? 1 : 0} 1 ${p(a)} Z" fill="${C[i % 7]}" stroke="#fff" stroke-width="2"/><rect x="235" y="${22 + i * 25}" width="15" height="15" rx="4" fill="${C[i % 7]}"/><text x="258" y="${35 + i * 25}">${t} (${v})</text>`; a0 = a; });
    else { if (type === 'courbe') g += `<polyline points="${D.map((x, i) => `${20 + L * (i + .5)},${y(x[1])}`).join(' ')}" fill="none" stroke="#1f6fbf" stroke-width="4"/>`; D.forEach(([t, v], i) => { const x = 20 + L * (i + .5); g += (type === 'courbe' ? `<circle cx="${x}" cy="${y(v)}" r="6" fill="#1f6fbf"/>` : `<rect x="${x - L * .32}" y="${y(v)}" width="${L * .64}" height="${170 - y(v)}" rx="5" fill="#1f6fbf"/>`) + `<text x="${x}" y="${y(v) - 10}" text-anchor="middle">${v}</text><text x="${x}" y="192" text-anchor="middle">${t}</text>`; }); g += '<path d="M20 170H440" stroke="#8e8e93" stroke-width="2"/>'; }
    return `<div class="ep-graphe"><p>${r.titre || 'Sans titre'}</p><svg viewBox="0 0 460 204" role="img" aria-label="Aperçu du graphique">${type ? g : '<text x="230" y="105" text-anchor="middle">Choisis un graphique</text>'}</svg></div>`;
  }
  const diapo = (e, r) => `<div class="ep-diapo" style="${r.couleurs || 'background:#fff;color:#1d1d1f'}" role="img" aria-label="Aperçu de la diapositive"><h4>${e.sujet}</h4><div>${r.texte || ''}</div><figure>${r.image || ''}</figure></div>`;
  /* Sur la page micro:bit (makecode.js chargé) : de vrais blocs emboîtés. Ailleurs : des lignes simples. */
  const MK = window.MkBlocs, bloc = t => MK ? MK.dedans(t) : t, entier = (t, ty) => MK ? MK.bloc(t, ty) : t;
  const prog = (L, f, plein) => MK ? MK.html(L.map((x, i) => ({ t: plein ? plein(x) : x[0], n: x[2] || 0, type: x[1], ligne: (z, c, a) => f(x, i, c, a) }))) : `<div class="ep-prog">${L.map((x, i) => f(x, i, `ep-b ep-b-${x[1]}`, `style="--n:${x[2] || 0}"`)).join('')}</div>`;
  const SENS = [[0, -1], [1, 0], [0, 1], [-1, 0]], BLOCS = { a: 'avancer', d: 'tourner à droite', g: 'tourner à gauche', r: 'répéter 3 fois : avancer' };
  function rouler(e, p) {
    let [x, y, d] = e.dep; const pas = () => { x += SENS[d][0]; y += SENS[d][1]; return x >= 0 && y >= 0 && x < e.w && y < e.h && !e.murs.some(m => m[0] === x && m[1] === y); };
    for (const b of p) { if (b === 'd') d = (d + 1) % 4; else if (b === 'g') d = (d + 3) % 4; else for (let i = b === 'r' ? 3 : 1; i--;) if (!pas()) return false; }
    return x === e.arr[0] && y === e.arr[1];
  }
  Object.assign(FORMATS, {
    styler: {
      vue(e, s) {
        s.r = s.r || e.lignes.map(() => 0);
        return aide('Touche une ligne de la page, puis un style. Tu peux changer d’avis.') + question(e.t) + cadre(e, `<div class="ep-word"><div class="ep-ruban" role="group" aria-label="Styles">${e.styles.map((t, j) => `<button type="button" data-e="y${j}"${s.o == null ? ' disabled' : ''} aria-pressed="${s.o != null && s.r[s.o] === j}">${t}</button>`).join('')}</div><div class="ep-docu">${e.lignes.map((x, i) => `<button type="button" class="ep-st${s.r[i]}" data-e="l${i}" aria-pressed="${s.o === i}">${x[0]}</button>`).join('')}</div></div>`);
      },
      clic(e, s, v) { const n = +v.slice(1); if (v[0] === 'l') s.o = s.o === n ? null : n; else { s.r[s.o] = n; s.vu = true; } },
      pret: (e, s) => !!s.vu, juge: (e, s) => e.par.map(l => l.every(i => s.r[i] === e.lignes[i][1]))
    },

    tableur: {
      vue(e, s) {
        s.f = s.f || {}; if (!s.o) s.o = e.cibles[0][0]; if (s.x == null) s.x = s.f[s.o] || '';
        const cible = a => e.cibles.some(c => c[0] === a), voir = a => { if (a === s.o && s.x) return ech(s.x); try { const v = valeurDe(e, s.f, a); return typeof v === 'number' ? v.toLocaleString('fr-BE', { maximumFractionDigits: 2 }) : ech(v); } catch (x) { return 'Erreur'; } };
        const C = [...'ABCDEFGH'].slice(0, e.cols);
        return aide('Choisis une cellule en couleur, écris ta formule, puis touche OK. Pendant que tu écris, tu peux aussi toucher une autre cellule pour ajouter son adresse.') + question(e.t) + cadre(e, `<div class="ep-tab"><div class="ep-nom"><b>${s.o}</b><input class="fq-champ" type="text" data-ok="ok" aria-label="Contenu de ${s.o}" value="${ech(s.x)}" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false"><button type="button" class="ep-ok" data-e="ok">OK</button></div>
          <div class="ep-signes" role="group" aria-label="Signes">${[...'=+-*/():'].map(x => `<button type="button" data-e="s${x}">${x}</button>`).join('')}<button type="button" data-e="e" aria-label="Effacer le dernier signe">⌫</button></div>
          <div class="ep-grille"><table><thead><tr><td></td>${C.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: e.ligs }, (_, l) => `<tr><th scope="row">${l + 1}</th>${C.map(c => { const a = c + (l + 1), t = voir(a); return `<td><button type="button" class="${cible(a) ? 'cible' : ''}${nb(e.cellules[a] || '') !== null || cible(a) ? ' nb' : ''}" data-e="c${a}" aria-pressed="${a === s.o}" aria-label="${a}${t ? ' : ' + t : ', vide'}">${t}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table></div></div>`);
      },
      clic(e, s, v) {
        const x = s.x || '', ranger = () => { const t = fermer(s.x || ''); if (t) s.f[s.o] = t; else delete s.f[s.o]; };
        if (v === 'ok') { ranger(); s.x = ''; s.fini = true; const l = e.cibles.find(c => !s.f[c[0]]); if (l) s.o = l[0]; else s.x = s.f[s.o]; }
        else if (v === 'e') s.x = x.slice(0, -1); else if (v[0] === 's') s.x = x + v.slice(1);
        else { const a = v.slice(1); if (x[0] === '=' && /[=+\-*/(:;]$/.test(x)) s.x = x + a; else if (e.cibles.some(c => c[0] === a)) { ranger(); s.o = a; s.x = s.f[a] || ''; } }
      },
      pret: (e, s) => !!s.f && e.cibles.every(c => s.f[c[0]]),
      juge(e, s) { if (s.x) s.f[s.o] = fermer(s.x); return e.par.map(l => l.every(i => suit(e, e.cibles[i][0], s.f[e.cibles[i][0]]))); }
    },

    atelier: {
      vue(e, s, m) {
        s.r = s.r || {}; const de = choixDe(e, m), r = {}; e.champs.forEach((c, i) => { if (s.r[i] != null) r[c.c] = c.d ? c.d[s.r[i]] : c.o[s.r[i]]; });
        return aide('Choisis une réponse par ligne : l’aperçu change tout de suite.') + question(e.t) + cadre(e, `<div class="ep-atelier"><div>${({ graphe, soiree, score, prompt }[e.apercu] || diapo)(e, r)}</div><div class="ep-champs">${e.champs.map((c, i) => `<div role="group" aria-label="${c.l}"><strong>${c.l}</strong>${de(i).map(j => `<button type="button" data-e="q${i}_${j}" aria-pressed="${s.r[i] === j}">${c.o[j]}</button>`).join('')}</div>`).join('')}</div></div>`);
      },
      clic(e, s, v) { const [i, j] = v.slice(1).split('_').map(Number); s.r[i] = j; },
      pret: (e, s) => !!s.r && e.champs.every((c, i) => s.r[i] != null), juge: (e, s) => e.par.map(l => l.every(i => s.r[i] === 0))
    },

    robot: {
      vue(e, s) {
        s.p = s.p || []; let g = '';
        for (let y = 0; y < e.h; y++) for (let x = 0; x < e.w; x++) { const mur = e.murs.some(m => m[0] === x && m[1] === y), ici = e.dep[0] === x && e.dep[1] === y, but = e.arr[0] === x && e.arr[1] === y; g += `<span class="${mur ? 'mur' : ''}">${ici ? `<i class="ep-bot" style="--a:${e.dep[2] * 90}deg">${ic('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>')}</i>` : but ? '<i class="ep-but">★</i>' : ''}</span>`; }
        return aide('Touche les blocs pour écrire ton programme. Il sera lancé quand tu valideras : vérifie-le bien dans ta tête.') + question(e.t) + `<div class="ep-robot"><div class="ep-plateau" style="--w:${e.w}" role="img" aria-label="${e.desc}">${g}</div><div><div class="ep-palette" role="group" aria-label="Blocs">${Object.entries(BLOCS).map(([k, t]) => `<button type="button" class="ep-b ep-b-${k === 'r' ? 'lo' : 'ac'}" data-e="${k}"${s.p.length > 19 ? ' disabled' : ''}>${t}</button>`).join('')}</div><p class="ep-sous">Ton programme : ${s.p.length} bloc${s.p.length > 1 ? 's' : ''}</p><ol class="ep-suite">${s.p.map((k, i) => `<li><button type="button" class="ep-b ep-b-${k === 'r' ? 'lo' : 'ac'}" data-e="x${i}" aria-label="Enlever : ${BLOCS[k]}">${BLOCS[k]}</button></li>`).join('') || '<li class="ep-vide">Vide pour l’instant.</li>'}</ol>${s.p.length ? '<p class="ep-sous">Touche un bloc du programme pour l’enlever.</p>' : ''}</div></div>`;
      },
      clic(e, s, v) { if (v[0] === 'x') s.p.splice(+v.slice(1), 1); else s.p.push(v); },
      pret: (e, s) => !!s.p && s.p.length > 0, juge: (e, s) => { const ok = rouler(e, s.p); return [ok, ok && s.p.length <= e.max]; }
    },

    bug: {
      vue: (e, s, m) => aide('Touche la ligne qui contient l’erreur, puis choisis la correction.') + question(e.t) + `<div class="ep-duo"><div>${prog(e.lignes, (x, i, c, n) => `<button type="button" class="${c}" ${n} data-e="l${i}" aria-pressed="${s.l === i}">${bloc(x[0])}</button>`)}</div><div class="ep-champs"><div role="group" aria-label="Correction"><strong>${e.q || 'Que mets-tu à la place ?'}</strong>${m(e.o).map(j => `<button type="button" data-e="o${j}" aria-pressed="${s.c === j}">${entier(e.o[j], e.lignes[e.faute][1])}</button>`).join('')}</div></div></div>`,
      clic(e, s, v) { s[v[0] === 'l' ? 'l' : 'c'] = +v.slice(1); },
      pret: (e, s) => s.l != null && s.c != null, juge: (e, s) => [s.l === e.faute, s.c === 0]
    },

    blocs: {
      vue(e, s, m) {
        s.r = s.r || {}; const T = e.lignes.filter(x => x[3]), o = s.o == null ? (s.o = 0) : s.o, plat = T.flatMap((x, i) => x[3].map((t, j) => [i, j])), l = m(plat.map(([i, j]) => T[i][3][j])).map(q => plat[q]).filter(q => q[0] === o);
        return aide('Touche un trou du programme, puis le bloc à y mettre. Tu peux changer d’avis.') + question(e.t) + `<div class="ep-duo"><div>${prog(e.lignes, (x, i, c, n) => { if (!x[3]) return `<span class="${c}" ${n}>${bloc(x[0])}</span>`; const k = T.indexOf(x); return `<button type="button" class="${c}" ${n} data-e="t${k}" aria-pressed="${o === k}">${MK && x[0] === '___' && s.r[k] != null ? bloc(x[3][s.r[k]]) : x[0].replace('___', `<em${s.r[k] == null ? ' class="vide"' : ''}>${s.r[k] == null ? '?' : x[3][s.r[k]]}</em>`)}</button>`; }, x => { const k = T.indexOf(x); return x[3] && s.r[k] != null ? x[0].replace('___', x[3][s.r[k]]) : x[0]; })}</div><div class="ep-champs"><div role="group" aria-label="Blocs possibles"><strong>Pour le trou choisi</strong>${l.map(([, j]) => `<button type="button" data-e="o${j}" aria-pressed="${s.r[o] === j}">${T[o][0] === '___' ? entier(T[o][3][j], T[o][1]) : T[o][3][j]}</button>`).join('')}</div></div></div>`;
      },
      clic(e, s, v) { const n = +v.slice(1), N = e.lignes.filter(x => x[3]).length; if (v[0] === 't') { s.o = n; return; } const neuf = s.r[s.o] == null; s.r[s.o] = n; if (neuf) for (let i = 0; i < N; i++) if (s.r[i] == null) { s.o = i; break; } },
      pret: (e, s) => !!s.r && e.lignes.filter(x => x[3]).every((x, i) => s.r[i] != null), juge: (e, s) => e.par.map(l => l.every(i => s.r[i] === 0))
    }
  });

  /* ---------- Simulateurs de sécurité ---------- */
  /* Aperçu « soirée » : la journée se remplit au fil des choix. Aperçu « score » : la fiche « Une info fiable ? » fait l'addition. */
  const soiree = (e, r) => `<ol class="ep-soiree" aria-label="Aperçu de la soirée">${e.champs.map(c => `<li><b>${c.h}</b><span>${r[c.c] || '…'}</span></li>`).join('')}</ol>`;
  const score = (e, r) => { const N = e.champs.filter(c => c.d && typeof c.d[0] === 'number'), t = N.reduce((a, c) => a + (r[c.c] || 0), 0), plein = N.every(c => r[c.c] != null); return `<div class="ep-score"><p>Score : <strong>${plein ? Math.max(0, t) : '…'} / 16</strong></p><table><tbody>${[['A', '14 à 16'], ['B', '11 à 13'], ['C', '7 à 10'], ['D', '3 à 6'], ['E', '0 à 2']].map(x => `<tr><th scope="row">${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</tbody></table></div>`; };
  const prompt = (e, r) => `<div class="ep-prompt"><small>Ton message à l’IA</small><p>${e.champs.map(c => r[c.c] || '…').join(' ')}</p></div>`;
  const PICTOS = [['violence', 'Violence'], ['bad_language', 'Langage grossier'], ['fear', 'Peur'], ['horror', 'Horreur'], ['drugs', 'Drogues'], ['gambling', 'Jeux de hasard'], ['discrimination', 'Discrimination'], ['in-game-purchase', 'Achats intégrés']], AGES = [3, 7, 12, 16, 18];
  const deux = (e, a, b) => e.pts.length === 1 ? [a && b] : [a, b];   // un seul point : tout doit être juste
  Object.assign(FORMATS, {
    page: {
      vue(e, s) {
        const z = (x, j) => x[1] === null ? `<div class="ep-z ${x[2] || ''}">${x[0]}</div>` : `<button type="button" class="ep-z ${x[2] || ''}" data-e="${j}" aria-pressed="${!!s[j]}">${x[0]}</button>`;
        const tete = e.url ? `<div class="ep-conv-tete ep-url"><strong>${e.url}</strong></div>` : `<div class="ep-conv-tete ep-pages">${e.app ? `<img src="../assets/img/apps/${e.app}.webp" alt="" width="34" height="34">` : ''}<strong>${e.titre}</strong></div>`;
        const doc = `<div class="ep-ipad ep-seul ep-long"><div class="ep-conv">${tete}<div class="ep-page${e.photos ? ' ep-photos' : ''}">${e.zones.map(z).join('')}</div></div></div>`;
        return aide(e.un ? 'Touche une seule réponse. Tu peux changer d’avis.' : 'Touche tout ce qui convient. Touche encore pour annuler.') + question(e.t) + (e.modele ? `<div class="ep-compare"><div><h4>${e.modele.l}</h4><div class="ep-ipad ep-seul ep-long"><div class="ep-conv"><div class="ep-conv-tete ep-url"><strong>${e.modele.url}</strong></div><div class="ep-page">${e.modele.z.map(x => z([x[0], null, x[1]])).join('')}</div></div></div></div><div><h4>${e.ici}</h4>${doc}</div></div>` : doc);
      },
      clic(e, s, v) { const a = s[v]; if (e.un) Object.keys(s).forEach(k => delete s[k]); s[v] = !a; },
      pret: (e, s) => e.zones.some((x, j) => s[j]),
      juge: (e, s) => deux(e, e.zones.every((x, j) => !x[1] || !!s[j]), e.zones.every((x, j) => x[1] || !s[j]) && e.zones.some((x, j) => s[j]))
    },

    motdepasse: {
      vue: (e, s) => aide('Invente un mot de passe pour cet exercice. N’écris jamais un vrai mot de passe à toi.') + question(e.t) + `<div class="ep-duo"><div class="ep-fiche"><strong>${e.qui}</strong><dl>${e.fiche.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div><label class="ep-mdp"><span>Nouveau mot de passe</span><input class="fq-champ" type="text" value="${ech(s.x || '')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="60"></label></div>`,
      clic() { }, pret: (e, s) => !!(s.x || '').trim(),
      juge(e, s) {
        const t = s.x.trim(), n = norme(t).replace(/[^a-z0-9]/g, ''), clair = n.replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's'), types = [/[a-zà-ÿ]/, /[A-ZÀ-Ý]/, /\d/, /[^A-Za-zÀ-ÿ\d]/].filter(r => r.test(t)).length;
        const devine = [...e.interdits, 'azerty', 'qwerty', 'password', 'motdepasse', 'bonjour', 'soleil', 'abcd'].some(m => n.includes(m) || clair.includes(m)) || /0123|1234|2345|3456|4567|5678|6789|9876|8765|4321|(19|20)\d\d|(.)\2\2/.test(n);
        return [t.length >= 12 && types >= 3, t.length >= 8 && !devine];
      }
    },

    requete: {
      vue(e, s, m) {
        s.l = s.l || []; const mots = e.mots.map(x => x[0]);
        return aide('Touche un élément pour l’ajouter à ta recherche. Touche-le dans la barre pour l’enlever.') + question(e.t) + `<div class="ep-chercher"><div class="ep-barre" role="group" aria-label="Ta recherche">${IC.globe}${s.l.length ? s.l.map(j => `<button type="button" data-e="w${j}" aria-label="Enlever ${mots[j]}">${mots[j]}</button>`).join('') : '<span>Ta recherche…</span>'}</div><div class="fq-mots" role="group" aria-label="Éléments">${m(mots).map(j => `<button type="button" class="fq-mot" data-e="w${j}"${s.l.includes(j) ? ' disabled' : ''}>${mots[j]}</button>`).join('')}</div></div>`;
      },
      clic(e, s, v) { const n = +v.slice(1), k = s.l.indexOf(n); k >= 0 ? s.l.splice(k, 1) : s.l.push(n); },
      pret: (e, s) => !!(s.l && s.l.length), juge: (e, s) => deux(e, e.mots.every((x, j) => !x[1] || s.l.includes(j)), !!s.l.length && s.l.every(j => e.mots[j][1]))
    },

    pegi: {
      vue(e, s) {
        s.p = s.p || [];
        return aide('Choisis l’âge, puis tous les pictogrammes qui conviennent. Tu peux changer d’avis.') + question(e.t) + `<div class="ep-pegi"><div class="ep-fiche"><strong>${e.jeu}</strong><ul>${e.contenu.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h4>L’âge</h4><div class="ep-ages" role="group" aria-label="Âge PEGI">${AGES.map(a => `<button type="button" data-e="a${a}" aria-pressed="${s.a === a}"><img src="../assets/img/pegi/pegi-${a}.svg" alt="PEGI ${a}" width="54" height="66"></button>`).join('')}</div><h4>Les pictogrammes</h4><div class="ep-pictos" role="group" aria-label="Pictogrammes">${PICTOS.map(([f, t], j) => `<button type="button" data-e="p${j}" aria-pressed="${s.p.includes(j)}"><img src="../assets/img/pegi/${f}.png" alt="" width="46" height="46"><span>${t}</span></button>`).join('')}</div></div></div>`;
      },
      clic(e, s, v) { const n = +v.slice(1); if (v[0] === 'a') s.a = n; else { const k = s.p.indexOf(n); k >= 0 ? s.p.splice(k, 1) : s.p.push(n); } },
      pret: (e, s) => s.a != null && s.p.length > 0, juge: (e, s) => [s.a === e.age, s.p.length === e.pictos.length && e.pictos.every(f => s.p.includes(PICTOS.findIndex(x => x[0] === f)))]
    }
  });

  function jouer(zone, ev, depart) {
    const E = ev.etapes, premier = []; let total = 0;
    E.forEach(e => { premier.push(total); total += e.pts.length; });
    const points = E.flatMap(e => e.pts.map(([n, t, o, x]) => ({ n, t, o, c: 0, e: x })));
    (window.NOTIONS = window.NOTIONS || {})[ev.id] = ev.notions.map((k, n) => [k.t, points.map((p, i) => p.n === n ? i : -1).filter(i => i >= 0), k.tab]);
    const cle = 'fn-epreuve-' + ev.id;
    let rep = {}; try { rep = JSON.parse(localStorage.getItem(cle)) || {}; } catch (e) { }   // { n° d'étape : [vrai/faux par point] }
    const garder = () => { try { Object.keys(rep).length ? localStorage.setItem(cle, JSON.stringify(rep)) : localStorage.removeItem(cle); } catch (e) { } };
    const faites = () => E.filter((e, k) => rep[k]).length, juste = i => { let k = premier.length - 1; while (premier[k] > i) k--; return !!(rep[k] || [])[i - premier[k]]; };
    let ordre = Melange.questions(ev.id, E.length, faites() > 0), k = null, s = {}, parti = false;
    zone.classList.add('fq');
    const viser = q => { const e = zone.querySelector(q); if (e) e.focus({ preventScroll: true }); };
    const cadrer = () => { const y = zone.getBoundingClientRect().top; if (y < 80 || y > innerHeight / 2) window.scrollTo({ top: y + scrollY - 100, behavior: 'instant' }); };

    function dessiner() {
      if (k == null) { k = ordre.find(i => !rep[i]); s = {}; }
      if (k == null) { const b = points.filter((p, i) => juste(i)).length; zone.innerHTML = Formats.resultat(ev.id, juste, points, ev.parfait); JediQuiz.fin(ev.id, b, total); return; }
      if (!parti && !faites()) { zone.innerHTML = depart(E.length, total); return; }
      const e = E[k], n = faites(), F = FORMATS[e.f], v = e.pts.length;
      const haut = zone.querySelector('.ep-msgs, .ep-fil')?.scrollTop || 0;
      zone.innerHTML = `<div class="cx-jeu-haut"><span>Étape ${n + 1} sur ${E.length}</span><span class="cx-score">${v} point${v > 1 ? 's' : ''}</span></div><div class="cx-barre" aria-hidden="true"><span style="width:${n / E.length * 100}%"></span></div>
        <div class="ep-etape">${F.vue(e, s, o => Melange.reponses(ev.id, k, o))}</div>
        <p class="fq-actions"><button type="button" class="btn" data-fq="valider"${F.pret(e, s) ? '' : ' disabled'}>${n + 1 < E.length ? 'Étape suivante' : 'Terminer'} <span aria-hidden="true">→</span></button>${n ? '<button type="button" class="btn ghost" data-fq="annuler">Recommencer</button>' : ''}</p>`;
      const f = zone.querySelector('.ep-msgs'); if (f) f.scrollTop = f.scrollHeight; else if (haut) zone.querySelector('.ep-fil').scrollTop = haut;
    }
    function valider() {
      const e = E[k], F = FORMATS[e.f]; if (!F.pret(e, s)) return;
      rep[k] = F.juge(e, s).map(Boolean); garder(); k = null;
      if (faites() === E.length) {
        Formats.terminer(ev.id, points.filter((p, i) => juste(i)).length, total);
        if (window.Revoir) points.forEach((p, i) => Revoir.noter(zone, ev.id, i, { x: 'L’évaluation', t: p.t, o: p.o, c: 0, e: p.e }, juste(i) ? 0 : -1));
      }
      dessiner(); cadrer(); viser('.fq-q, h4');
    }
    const neuf = () => { rep = {}; garder(); Melange.neuf(ev.id); ordre = Melange.questions(ev.id, E.length); k = null; parti = false; JediQuiz.raz(ev.id); dessiner(); cadrer(); };
    zone.addEventListener('click', x => {
      const b = x.target.closest('button'); if (!b || !zone.contains(b)) return; const d = b.dataset;
      if (d.e != null) { FORMATS[E[k].f].clic(E[k], s, d.e); dessiner(); viser(`[data-e="${d.e}"]:not(:disabled)`); }
      else if (d.fq === 'partir') { parti = true; dessiner(); cadrer(); viser('.fq-q'); }
      else if (d.fq === 'valider') valider();
      else if (d.fq === 'annuler') { if (confirm('Recommencer ? Tes réponses seront effacées.')) neuf(); }
      else if (d.fq === 'refaire' && !Formats.reste(ev.id)) neuf();
    });
    zone.addEventListener('input', x => { s.x = x.target.value; zone.querySelector('[data-fq="valider"]').disabled = !FORMATS[E[k].f].pret(E[k], s); });
    zone.addEventListener('keydown', x => { if (x.key === 'Enter' && x.target.matches('input')) { x.preventDefault(); x.target.dataset.ok ? zone.querySelector(`[data-e="${x.target.dataset.ok}"]`).click() : valider(); } });
    dessiner();
  }
  return { jouer };
})();
